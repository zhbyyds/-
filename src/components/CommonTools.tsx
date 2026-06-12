import React, { useState, useEffect } from 'react';
import { ChevronRight, ArrowLeft, Send, Sparkles, Mail, Calculator, Ruler, Scissors, Package2, FileText, ArrowRight, Check, RefreshCw } from 'lucide-react';
import PaperCalculator from './calculators/PaperCalculator';
import PrintSizeCalculator from './calculators/PrintSizeCalculator';
import SlittingCalculator from './calculators/SlittingCalculator';
import CabinetPalletBoarding from './calculators/CabinetPalletBoarding';
import SharedFiles from './calculators/SharedFiles';

interface CommonToolsProps {
  forcedOpenTool?: string | null;
  onClearForcedTool: () => void;
}

export default function CommonTools({ forcedOpenTool, onClearForcedTool }: CommonToolsProps) {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyForm, setApplyForm] = useState({ name: '', purpose: '', desc: '' });
  const [applySubmitted, setApplySubmitted] = useState(false);

  // Handle auto-focusing on tool trigger from global navigation
  useEffect(() => {
    if (forcedOpenTool) {
      setActiveTool(forcedOpenTool);
      onClearForcedTool(); // Consume the trigger state
    }
  }, [forcedOpenTool, onClearForcedTool]);

  const tools = [
    {
      id: 'paper',
      title: '纸&纸箱计算',
      desc: '自动化纸张克重与纸箱规格匹配计算器，提升生产规划效率。',
      icon: <Calculator className="w-6 h-6 text-[#006a63]" />,
      component: <PaperCalculator />,
      accentBg: 'bg-teal-50/50 border-teal-100',
    },
    {
      id: 'print',
      title: '印刷尺寸计算',
      desc: '精确核算印刷展开图尺寸及版材利用率，减少原材料浪费。',
      icon: <Ruler className="w-6 h-6 text-gray-700" />,
      component: <PrintSizeCalculator />,
      accentBg: 'bg-stone-50 border-stone-200/50',
    },
    {
      id: 'slitting',
      title: '分切方案',
      desc: '卷材分切最优路径算法，支持多种模具与规格组合计算。',
      icon: <Scissors className="w-6 h-6 text-emerald-700" />,
      component: <SlittingCalculator />,
      accentBg: 'bg-emerald-50/50 border-emerald-100',
    },
    {
      id: 'boarding',
      title: '纸箱摆板',
      desc: '优化托盘与集装箱装载率，可视化摆板方案生成工具。',
      icon: <Package2 className="w-6 h-6 text-orange-700" />,
      component: <CabinetPalletBoarding />,
      accentBg: 'bg-orange-50/40 border-orange-100',
    },
    {
      id: 'files',
      title: '共享文件',
      desc: '团队协作文档库，包含最新的施工标准、模具规范与模板。',
      icon: <FileText className="w-6 h-6 text-indigo-700" />,
      component: <SharedFiles />,
      accentBg: 'bg-indigo-50/40 border-indigo-100',
    }
  ];

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplySubmitted(true);
    setTimeout(() => {
      setShowApplyModal(false);
      setApplyForm({ name: '', purpose: '', desc: '' });
      setApplySubmitted(false);
      alert('【系统消息】: 您的定制计算工具需求已成功投递至系统管理员！预计会在2个工作日内进行可行性评估。');
    }, 1200);
  };

  const selectedTool = tools.find(t => t.id === activeTool);

  return (
    <div className="w-full space-y-6 animate-in fade-in duration-300">
      {/* Breadcrumbs */}
      <div className="flex items-center text-xs text-[#3c4947] gap-1.5 font-semibold">
        <span>Management System</span>
        <ChevronRight className="w-3.5 h-3.5" />
        {activeTool ? (
          <>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTool(null);
              }}
              className="hover:text-[#006a63] hover:underline"
            >
              常用工具
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#006a63] font-bold">{selectedTool?.title}</span>
          </>
        ) : (
          <span className="text-[#006a63] font-bold">常用工具</span>
        )}
      </div>

      {activeTool && selectedTool ? (
        /* Expanded Active Tool view */
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTool(null)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#bbc9c7] text-[#3c4947] font-semibold rounded-lg text-xs hover:bg-[#eff4f9] active:scale-95 transition-all cursor-pointer shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回常用工具列表</span>
            </button>
          </div>
          {selectedTool.component}
        </div>
      ) : (
        /* Grid Tool lists view */
        <>
          {/* Page Title Section */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-[#171c20] font-headline">常用工具</h3>
            <p className="text-sm text-[#3c4947] mt-1 font-semibold">快速访问高精度系统计算器、纸样分切方案及车间共享文件材料库。</p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <div
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`group border rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden relative flex flex-col justify-between bg-white ${tool.accentBg}`}
              >
                {/* Large Background Icon Watermark */}
                <div className="absolute -right-2 -top-2 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none select-none">
                  {React.cloneElement(tool.icon, { className: 'w-24 h-24' })}
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-white border border-[#dee3e8] rounded-xl flex items-center justify-center shadow-xs">
                      {tool.icon}
                    </div>
                    {/* Perfect title tag for test xpath selectors */}
                    <h4 className="text-sm font-bold text-[#171c20] font-headline">{tool.title}</h4>
                  </div>
                  <p className="text-xs text-[#3c4947] leading-relaxed mb-6 font-semibold">
                    {tool.desc}
                  </p>
                </div>

                <div className="flex items-center text-[#006a63] font-bold text-xs group-hover:gap-2 gap-1 transition-all">
                  <span>立即进入</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))}

            {/* Request Tool Card */}
            <div className="group bg-[#006a63] text-white p-6 rounded-xl shadow-md relative overflow-hidden flex flex-col justify-between transition-all duration-300">
              <div className="z-10">
                <h4 className="text-sm font-bold font-headline mb-2">需要新工具？</h4>
                <p className="text-xs opacity-90 leading-relaxed font-semibold">
                  如果您需要添加新的自动化计算逻辑、定制纸型计算模型，请联系系统管理员申请定制。
                </p>
              </div>
              <button
                onClick={() => {
                  setApplyForm({ name: '', purpose: '', desc: '' });
                  setApplySubmitted(false);
                  setShowApplyModal(true);
                }}
                className="z-10 mt-6 bg-white text-[#006a63] hover:bg-[#79f7ea] hover:text-[#00201d] px-4 py-2 rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer active:scale-95"
              >
                <Mail className="w-4 h-4" />
                申请添加
              </button>
              {/* Background gradient sphere */}
              <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-[#79f7ea]/15 rounded-full blur-2xl"></div>
            </div>
          </div>

          {/* Quick usage history list */}
          <div className="mt-8 bg-white border border-[#dee3e8] rounded-xl overflow-hidden">
            <div className="px-5 py-3 border-b border-[#dee3e8] bg-[#eff4f9]/40 flex justify-between items-center text-xs">
              <span className="font-bold text-[#171c20] font-headline">最近使用的工具</span>
              <span className="text-[10px] text-[#3c4947] font-semibold">自动同步上一次工作成果</span>
            </div>
            <div className="divide-y divide-[#eff4f9] text-xs">
              <div
                onClick={() => setActiveTool('paper')}
                className="p-4 hover:bg-[#f5faff] transition-colors flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono font-bold text-[#bbc9c7] w-6 shrink-0 group-hover:text-[#006a63]">01</span>
                  <div>
                    <p className="font-bold text-gray-800">纸&纸箱计算器 v2.4</p>
                    <span className="text-[10px] text-gray-500 font-semibold mt-0.5 inline-block">最后访问: 2小时前</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#006a63]" />
              </div>

              <div
                onClick={() => setActiveTool('slitting')}
                className="p-4 hover:bg-[#f5faff] transition-colors flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono font-bold text-[#bbc9c7] w-6 shrink-0 group-hover:text-[#006a63]">02</span>
                  <div>
                    <p className="font-bold text-gray-800">分切方案生成器</p>
                    <span className="text-[10px] text-gray-500 font-semibold mt-0.5 inline-block">最后访问: 昨天</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#006a63]" />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Applied Tool Request Dialog */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center">
          <div
            onClick={() => setShowApplyModal(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          ></div>
          <div className="bg-white border border-[#dee3e8] rounded-xl shadow-2xl p-6 w-md max-w-full z-10 animate-in zoom-in-95 duration-150">
            <h4 className="text-sm font-bold text-[#171c20] font-headline border-b border-[#dee3e8] pb-3 mb-4 flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#006a63]" />
              联系管理员申请定制定制计算工具
            </h4>
            
            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-[#3c4947] block mb-1">工具名称 *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 纸板原浆进出口汇率换算"
                  value={applyForm.name}
                  onChange={e => setApplyForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-[#eff4f9]/50 border border-[#bbc9c7] rounded px-3 py-1.5 text-xs text-gray-900 outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#3c4947] block mb-1">主要业务计算用途 *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 计算海运集装箱重型包装破裂系数"
                  value={applyForm.purpose}
                  onChange={e => setApplyForm(prev => ({ ...prev, purpose: e.target.value }))}
                  className="w-full bg-[#eff4f9]/50 border border-[#bbc9c7] rounded px-3 py-1.5 text-xs text-gray-900 outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#3c4947] block mb-1">功能描述 / 所需算法公式细节</label>
                <textarea
                  rows={3}
                  placeholder="请输入您的计算公式，所需输入栏名称..."
                  value={applyForm.desc}
                  onChange={e => setApplyForm(prev => ({ ...prev, desc: e.target.value }))}
                  className="w-full bg-[#eff4f9]/50 border border-[#bbc9c7] rounded px-3 py-1.5 text-xs text-gray-900 outline-none resize-none"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 text-xs pt-2">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="px-4 py-2 bg-[#f5faff] text-gray-700 border border-gray-300 rounded-lg font-semibold hover:bg-gray-100 cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={applySubmitted}
                  className="px-4 py-2 bg-[#006a63] text-white hover:bg-[#00504a] rounded-lg font-bold flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-55"
                >
                  {applySubmitted ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>正在递交...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>投递申请规格</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
