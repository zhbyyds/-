import React, { useState, useMemo } from 'react';
import { Download, Search, ChevronLeft, ChevronRight, CheckCircle, Clock, Settings2, ShieldCheck, AlertCircle, Eye, X, Printer, Barcode } from 'lucide-react';
import { ConstructionOrder, SearchFilters } from '../types';
import { initialOrders } from '../data';

export default function ConstructionQuery() {
  // Master lists
  const [orders, setOrders] = useState<ConstructionOrder[]>(initialOrders);
  
  // Search state
  const [filters, setFilters] = useState<SearchFilters>({
    date: '',
    orderNo: '',
    searchType: '施工单号',
    keyword: ''
  });

  // Local state for active search to simulate human submit clicking vs instant search
  const [activeFilters, setActiveFilters] = useState<SearchFilters>({
    date: '',
    orderNo: '',
    searchType: '施工单号',
    keyword: ''
  });

  // Pagination Table
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Selected order for structural blueprint drawer
  const [selectedOrderID, setSelectedOrderID] = useState<string | null>(null);

  // Status map to display visual operational status indicators
  const [orderStatuses, setOrderStatuses] = useState<Record<string, '待生产' | '配料中' | '生产中' | '已完工'>>({
    'SGD26051275': '生产中',
    'SGD26051276': '生产中',
    'SGD26051277': '待生产',
    'SGD26051278': '已完工',
    'SGD26051279': '已完工',
    'SGD26051380': '配料中',
  });

  // Handle setting active search filters on Query button click
  const handleQuery = () => {
    setActiveFilters({ ...filters });
    setCurrentPage(1);
  };

  // Perform filtering
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      // 1. Date filter
      if (activeFilters.date && order.date !== activeFilters.date) {
        return false;
      }
      // 2. Specific Order No search
      if (activeFilters.orderNo) {
        const orderNoLower = activeFilters.orderNo.toLowerCase();
        if (activeFilters.searchType === '施工单号') {
          if (!order.id.toLowerCase().includes(orderNoLower)) return false;
        } else {
          if (!order.customerOrderNo.toLowerCase().includes(orderNoLower)) return false;
        }
      }
      // 3. Keyword generic filter across multiple fields (product name, customer, remarks, requirements)
      if (activeFilters.keyword) {
        const kw = activeFilters.keyword.toLowerCase();
        const inId = order.id.toLowerCase().includes(kw);
        const inName = order.customerName.toLowerCase().includes(kw);
        const inProd = order.productName.toLowerCase().includes(kw);
        const inCustOrder = order.customerOrderNo.toLowerCase().includes(kw);
        const inRequirements = order.processingRequirements.toLowerCase().includes(kw);
        const inRemarks = order.remarks.toLowerCase().includes(kw);
        
        if (!inId && !inName && !inProd && !inCustOrder && !inRequirements && !inRemarks) {
          return false;
        }
      }
      return true;
    });
  }, [orders, activeFilters]);

  // Paginated calculations
  const totalItems = filteredOrders.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredOrders.slice(start, start + itemsPerPage);
  }, [filteredOrders, currentPage]);

  const displayedCountText = useMemo(() => {
    const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);
    // Mimic the huge total count for visual realism but adjust accurately
    const mockTotalMultiplier = totalItems === initialOrders.length ? 1248 : totalItems;
    const displayedStart = totalItems === initialOrders.length ? 1 : startItem;
    const displayedEnd = totalItems === initialOrders.length ? 10 : endItem;
    return `显示 ${displayedStart} 到 ${displayedEnd} 条，共 ${mockTotalMultiplier} 条记录`;
  }, [totalItems, currentPage, itemsPerPage]);

  const selectedOrder = useMemo(() => {
    return orders.find(o => o.id === selectedOrderID) || null;
  }, [orders, selectedOrderID]);

  const handleExport = () => {
    // Generate CSV content
    const headers = ['施工单号', '客户单号', '客户名称', '产品名称', '订单数量', '加工要求', '分切方案', '备注'];
    const rows = filteredOrders.map(o => [
      o.id,
      o.customerOrderNo,
      o.customerName,
      o.productName,
      o.orderQuantity,
      o.processingRequirements.replace(/\n/g, '; '),
      o.slittingSolution.replace(/\n/g, '; '),
      o.remarks
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `施工单列表_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const updateOrderStatus = (id: string, status: '待生产' | '配料中' | '生产中' | '已完工') => {
    setOrderStatuses(prev => ({ ...prev, [id]: status }));
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in duration-300">
      {/* Search Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <div>
            <h2 className="text-base font-bold text-slate-900 font-headline flex items-center gap-2">
              施工单查询 (Construction Order Query)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">多维度检索企业排产单、原材料规格与车间分切派工方案</p>
          </div>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all rounded-xl text-xs font-semibold shadow-md shadow-blue-500/10 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>导出 (Export)</span>
          </button>
        </div>

        {/* Filters Matrix */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 block">可选日期 (Select Date)</label>
            <input
              type="date"
              value={filters.date}
              onChange={(e) => setFilters(prev => ({ ...prev, date: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500/30 outline-none transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 block">施工单号 (Order No.)</label>
            <input
              type="text"
              placeholder="e.g. SGD26051275"
              value={filters.orderNo}
              onChange={(e) => setFilters(prev => ({ ...prev, orderNo: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500/30 outline-none transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 block">搜索类型 (Type)</label>
            <select
              value={filters.searchType}
              onChange={(e) => setFilters(prev => ({ ...prev, searchType: e.target.value as '施工单号' | '客户单号' }))}
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500/30 outline-none transition-all appearance-none"
            >
              <option value="施工单号">施工单号</option>
              <option value="客户单号">客户单号</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 block">输入查找信息 (Search Info)</label>
            <input
              type="text"
              placeholder="产品/客户/备注关键词..."
              value={filters.keyword}
              onChange={(e) => setFilters(prev => ({ ...prev, keyword: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500/30 outline-none transition-all"
            />
          </div>

          <div>
            <button
              onClick={handleQuery}
              className="w-full bg-blue-600 text-white font-bold py-1.5 px-6 rounded-lg shadow-md shadow-blue-500/10 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-2 text-xs cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>查询 (Query)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Order Data Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[460px]">
        <div className="overflow-x-auto flex-grow custom-scrollbar">
          <table className="w-full border-collapse table-auto text-left">
            <thead className="sticky top-0 z-10 bg-slate-100 text-slate-800 font-bold text-xs uppercase border-b border-slate-200">
              <tr>
                <th className="px-4 py-3.5 border-r border-slate-200/50 min-w-[130px]">施工单号</th>
                <th className="px-4 py-3.5 border-r border-slate-200/50 min-w-[80px]">排产状态</th>
                <th className="px-4 py-3.5 border-r border-slate-200/50 min-w-[90px]">客户单号</th>
                <th className="px-4 py-3.5 border-r border-slate-200/50 min-w-[90px]">客户名称</th>
                <th className="px-4 py-3.5 border-r border-slate-200/50 min-w-[240px]">产品名称</th>
                <th className="px-4 py-3.5 border-r border-slate-200/50 min-w-[90px] text-right">订单数量</th>
                <th className="px-4 py-3.5 border-r border-slate-200/50 min-w-[240px]">施工单材料</th>
                <th className="px-4 py-3.5 border-r border-slate-200/50 min-w-[90px]">材料米数</th>
                <th className="px-4 py-3.5 border-r border-slate-200/50 min-w-[200px]">加工要求</th>
                <th className="px-4 py-3.5 border-r border-slate-200/50 min-w-[200px]">分切方案</th>
                <th className="px-4 py-3.5 min-w-[120px]">备注</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600 text-xs">
              {paginatedOrders.length > 0 ? (
                paginatedOrders.map((order, idx) => {
                  const status = orderStatuses[order.id] || '待生产';
                  return (
                    <tr
                      key={order.id}
                      onClick={() => setSelectedOrderID(order.id)}
                      className="hover:bg-slate-50 transition-colors cursor-pointer group"
                    >
                      {/* Order No - Styled in bold primary */}
                      <td className="px-4 py-4 border-r border-slate-200/50 text-blue-600 font-bold">
                        <div className="flex items-center gap-1.5">
                          <Eye className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
                          <span>{order.id}</span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4 border-r border-slate-200/50">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold ${
                          status === '已完工'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : status === '生产中'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : status === '配料中'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            status === '已完工' ? 'bg-emerald-500' :
                            status === '生产中' ? 'bg-blue-500' :
                            status === '配料中' ? 'bg-amber-500' : 'bg-slate-400'
                          }`}></span>
                          {status}
                        </span>
                      </td>

                      <td className="px-4 py-4 border-r border-slate-200/50 font-medium text-slate-800">
                        {order.customerOrderNo}
                      </td>

                      <td className="px-4 py-4 border-r border-slate-200/50 hover:text-black">
                        {order.customerName}
                      </td>

                      <td className="px-4 py-4 border-r border-slate-200/50 leading-relaxed font-medium text-slate-800">
                        {order.productName}
                      </td>

                      <td className="px-4 py-4 border-r border-slate-200/50 font-semibold text-right text-slate-900 pr-5">
                        {order.orderQuantity.toLocaleString()}
                      </td>

                      <td className="px-4 py-4 border-r border-slate-200/50">
                        <div className="space-y-1">
                          {order.materialDetails.map((mat, mIdx) => (
                            <p key={mIdx} className="text-[11px] leading-snug font-medium text-slate-600">
                              {mat}
                            </p>
                          ))}
                        </div>
                      </td>

                      <td className="px-4 py-4 border-r border-slate-200/50">
                        <div className="space-y-1 font-mono text-[10px] text-slate-500">
                          {order.materialLengths.map((len, lIdx) => (
                            <p key={lIdx}>{len}米</p>
                          ))}
                        </div>
                      </td>

                      <td className="px-4 py-4 border-r border-slate-200/50 leading-relaxed text-slate-500">
                        {order.processingRequirements}
                      </td>

                      <td className="px-4 py-4 border-r border-slate-200/50 leading-relaxed font-semibold text-slate-800">
                        {order.slittingSolution}
                      </td>

                      <td className="px-4 py-4 text-xs italic text-slate-500">
                        {order.remarks}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={11} className="text-center py-20 text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                       <AlertCircle className="w-8 h-8 text-slate-300" />
                       <p className="font-semibold text-sm">未能找到符合检索条件的施工单</p>
                       <p className="text-xs text-slate-450">请尝试清除日期条件或输入其他施工单号/客户代号。</p>
                       <button
                         onClick={() => {
                           setFilters({ date: '', orderNo: '', searchType: '施工单号', keyword: '' });
                           setActiveFilters({ date: '', orderNo: '', searchType: '施工单号', keyword: '' });
                         }}
                         className="mt-2 text-xs text-blue-600 hover:underline font-bold"
                       >
                         重置搜索条件
                       </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Dynamic Pagination Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-500 font-semibold">{displayedCountText}</p>
          
          <div className="flex gap-1">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className={`w-8 h-8 flex items-center justify-center border border-slate-200 rounded transition-all duration-200 ${
                currentPage === 1
                  ? 'opacity-40 cursor-not-allowed text-slate-400'
                  : 'hover:bg-slate-100 text-slate-800 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-8 h-8 flex items-center justify-center rounded font-semibold text-xs transition-all duration-200 cursor-pointer ${
                  currentPage === pageNum
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10 font-bold'
                    : 'border border-slate-200 hover:bg-slate-100 text-slate-800'
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className={`w-8 h-8 flex items-center justify-center border border-slate-200 rounded transition-all duration-200 ${
                currentPage === totalPages
                  ? 'opacity-40 cursor-not-allowed text-slate-400'
                  : 'hover:bg-slate-100 text-slate-800 cursor-pointer'
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Slide-over Blueprint detail drawer */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="absolute inset-0 overflow-hidden">
            {/* Overlay backdrop */}
            <div
              onClick={() => setSelectedOrderID(null)}
              className="absolute inset-0 bg-slate-900/30 backdrop-blur-xs transition-opacity duration-300"
            ></div>

            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 md:pl-28">
              <div className="pointer-events-auto w-screen max-w-2xl bg-white border-l border-slate-200 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                {/* Header detail */}
                <div className="p-6 bg-slate-900 text-white flex justify-between items-center shrink-0">
                  <div className="flex items-center gap-3">
                    <Barcode className="w-10 h-10 stroke-1 text-blue-400" />
                    <div>
                      <h3 className="text-base font-bold font-headline">施工安全派工单 — {selectedOrder.id}</h3>
                      <p className="text-[11px] text-blue-400/90 uppercase font-semibold">Production Blueprint Card</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedOrderID(null)}
                    className="p-2 hover:bg-white/10 text-slate-400 hover:text-white rounded-full transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Blueprint Card Content */}
                <div className="flex-grow p-6 overflow-y-auto space-y-6 custom-scrollbar text-slate-600">
                  {/* Visual Blueprint Sheet Container */}
                  <div className="border-4 border-dashed border-slate-200 p-6 rounded-2xl bg-slate-50 space-y-6 relative overflow-hidden">
                    
                    {/* Badge Stamp watermark */}
                    <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full border-4 border-red-500/10 flex items-center justify-center rotate-12 pointer-events-none select-none">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-red-500/15">DIRECT PASS</span>
                    </div>

                    {/* Barcode representation */}
                    <div className="flex flex-col items-center border-b border-slate-200 pb-4">
                      <div className="h-10 w-64 bg-slate-950 flex items-center justify-between px-1.5 py-1 text-white select-none rounded-[1px]">
                        {Array.from({ length: 48 }).map((_, bIdx) => (
                          <div
                            key={bIdx}
                            className="h-full bg-white"
                            style={{
                              width: `${Math.floor(Math.random() * 3) + 1}px`,
                              opacity: Math.random() > 0.15 ? 1 : 0
                            }}
                          ></div>
                        ))}
                      </div>
                      <span className="text-[10px] font-mono mt-1 text-slate-455 tracking-wider">*{selectedOrder.id}*</span>
                    </div>

                    {/* Blueprint Parameters Grid */}
                    <div className="grid grid-cols-2 gap-4 text-xs font-medium">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">交货日期 (Due Date)</span>
                        <span className="text-slate-900 border-b border-slate-200 pb-1 block mt-0.5">{selectedOrder.date}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">客户单号 (Client PO)</span>
                        <span className="text-slate-900 border-b border-slate-200 pb-1 block mt-0.5">{selectedOrder.customerOrderNo}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">客户名称 (Client Name)</span>
                        <span className="text-slate-900 border-b border-slate-200 pb-1 block mt-0.5">{selectedOrder.customerName}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">排产定数 (Task Volume)</span>
                        <span className="text-blue-600 font-bold border-b border-slate-200 pb-1 block mt-0.5">{selectedOrder.orderQuantity.toLocaleString()} 米</span>
                      </div>
                    </div>

                    {/* Product Name Spec */}
                    <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                      <span className="text-[10px] text-blue-600 block uppercase font-bold mb-1">加工产品品名规格 (Product Name Spec)</span>
                      <p className="text-xs font-semibold text-slate-900 leading-relaxed">{selectedOrder.productName}</p>
                    </div>

                    {/* Materials & Volumes */}
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-bold mb-2">施工主配方物料构成 (Formulation Materials)</span>
                      <div className="space-y-2">
                        {selectedOrder.materialDetails.map((mat, mIdx) => (
                          <div key={mIdx} className="bg-white p-2.5 rounded-lg border border-slate-250 flex justify-between items-center text-xs">
                            <span className="font-semibold text-slate-700">{mat}</span>
                            <span className="font-mono text-slate-500 text-[11px] bg-slate-100 px-2 py-0.5 rounded">
                              {selectedOrder.materialLengths[mIdx] || selectedOrder.materialLengths[0]} 米
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Processing specifications & Slitting */}
                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold mb-1">主工艺加工标准 (Processing Directives)</span>
                        <div className="bg-white p-3.5 rounded-xl border border-slate-200 whitespace-pre-line text-xs leading-relaxed font-mono">
                          {selectedOrder.processingRequirements}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold mb-1">分切下料派工方案 (Slitting Path Method)</span>
                        <div className="bg-emerald-55 text-emerald-800 p-3.5 rounded-xl border border-emerald-200 text-xs leading-relaxed font-bold font-mono whitespace-pre-line">
                          {selectedOrder.slittingSolution}
                        </div>
                      </div>
                    </div>

                    {/* Remarks block */}
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-bold mb-1">车间注意事项备注 (Remarks)</span>
                      <p className="text-xs italic text-red-700 font-semibold bg-red-50 p-2.5 rounded-lg border border-red-100">{selectedOrder.remarks}</p>
                    </div>

                    {/* Inspector Signatures */}
                    <div className="flex justify-between items-center border-t border-slate-200 pt-4 text-[10px] text-slate-400 font-mono">
                      <div>编制: <span>温生辉</span></div>
                      <div>核对: <span>张志强</span></div>
                      <div>品质抽样: <span>合格 (PASS)</span></div>
                    </div>
                  </div>

                  {/* Flow Control panel for manager */}
                  <div className="bg-slate-50 p-4 border border-slate-250 rounded-2xl space-y-3">
                    <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Settings2 className="w-4 h-4 text-blue-600" />
                      车间流转控制 (Work Instruction Management)
                    </h4>
                    <p className="text-xs text-slate-500">
                      管理员可以调整此工单在车间的流转进度，调整后进度将即时更新至各控制台与顶层仪表盘中。
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1.5">
                      {(['待生产', '配料中', '生产中', '已完工'] as const).map((st) => {
                        const currentStatus = orderStatuses[selectedOrder.id] || '待生产';
                        const isActive = currentStatus === st;
                        return (
                          <button
                            key={st}
                            onClick={() => updateOrderStatus(selectedOrder.id, st)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              isActive
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                                : 'bg-white border border-slate-200 text-slate-655 hover:bg-slate-50'
                            }`}
                          >
                            {st}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Footer action */}
                <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-100 cursor-pointer active:scale-95 transition-all"
                  >
                    <Printer className="w-4 h-4" />
                    <span>打印派工单</span>
                  </button>
                  <button
                    onClick={() => setSelectedOrderID(null)}
                    className="px-4 py-2 bg-slate-900 text-white hover:bg-slate-950 rounded-xl text-xs font-semibold cursor-pointer active:scale-95 transition-all"
                  >
                    关闭窗口
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
