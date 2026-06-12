import React, { useState } from 'react';
import { Bell, HelpCircle, User, LogOut, FileSpreadsheet, AlertTriangle, ShieldCheck, CheckCircle, Search as SearchIcon } from 'lucide-react';
import { ActiveScreen } from '../types';

interface TopNavBarProps {
  activeScreen: ActiveScreen;
  onSearchTools?: (query: string) => void;
  onScreenChange?: (screen: ActiveScreen) => void;
}

export default function TopNavBar({
  activeScreen,
  onSearchTools,
  onScreenChange
}: TopNavBarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const notifications = [
    { id: 1, text: '施工单 SGD26051275 材料已入库，等待分切', time: '10分钟前', type: 'info' },
    { id: 2, text: '主管批准了 紧急施工单 SGD26051276', time: '1小时前', type: 'success' },
    { id: 3, text: '分切车间 2号印刷机即将进行预热准备', time: '2小时前', type: 'warning' },
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchVal(val);
    if (onSearchTools) {
      onSearchTools(val);
    }
  };

  return (
    <header className="flex justify-between items-center px-8 w-full h-16 sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm transition-all">
      {/* Left side info */}
      <div className="flex items-center gap-4">
        <span className="text-lg font-bold text-slate-900 font-headline">
          Construction Management
        </span>
        <div className="h-6 w-px bg-slate-200 mx-2"></div>
        <nav className="flex items-center gap-6">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (onScreenChange) onScreenChange('query');
            }}
            className={`transition-all text-sm font-semibold pb-1 border-b-2 hover:text-[#2563eb] ${
              activeScreen === 'query'
                ? 'text-[#2563eb] border-[#2563eb]'
                : 'text-slate-500 border-transparent hover:border-slate-300'
            }`}
          >
            Dashboard
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (onScreenChange) onScreenChange('tools');
            }}
            className={`transition-all text-sm font-semibold pb-1 border-b-2 hover:text-[#2563eb] ${
              activeScreen === 'tools'
                ? 'text-[#2563eb] border-[#2563eb]'
                : 'text-slate-500 border-transparent hover:border-slate-300'
            }`}
          >
            Reports
          </a>
        </nav>
      </div>

      {/* Right side interactions */}
      <div className="flex items-center gap-4">
        {/* Search tool block */}
        <div className="relative max-w-xs select-none">
          <input
            type="text"
            placeholder="Search tools..."
            value={searchVal}
            onChange={handleSearchChange}
            className="bg-slate-100 border-none rounded-full px-5 py-1.5 pl-9 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 w-52 md:w-60 outline-none transition-all duration-200"
          />
          <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 relative">
          {/* Notification Button */}
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowHelp(false);
            }}
            className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-full transition-all relative"
            title="通知中心"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>

          {/* Help Button */}
          <button
            onClick={() => {
              setShowHelp(!showHelp);
              setShowNotifications(false);
            }}
            className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-full transition-all"
            title="帮助文档"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          {/* Notification dropdown */}
          {showNotifications && (
            <div className="absolute right-10 top-11 bg-white border border-slate-200 rounded-2xl shadow-xl w-80 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-2 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
                <span className="font-semibold text-xs text-slate-900">消息中心</span>
                <span className="text-[10px] text-blue-600 cursor-pointer hover:underline">全部已读</span>
              </div>
              <div className="divide-y divide-slate-100">
                {notifications.map((notif) => (
                  <div key={notif.id} className="p-3 hover:bg-slate-50 transition-colors flex gap-2">
                    {notif.type === 'success' ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : notif.type === 'warning' ? (
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-xs text-slate-800 leading-relaxed font-medium">{notif.text}</p>
                      <span className="text-[10px] text-slate-400 block mt-0.5">{notif.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Help dropdown */}
          {showHelp && (
            <div className="absolute right-0 top-11 bg-white border border-slate-200 rounded-2xl shadow-xl w-72 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <h4 className="font-bold text-xs text-slate-900 mb-2">系统使用帮助</h4>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                施工单查询支持输入<b>施工单号</b>或<b>客户单号</b>进行针对性检索，同时支持日期范围筛选与物料条件模糊过滤。
              </p>
              <div className="text-[11px] text-blue-600 font-medium space-y-1">
                <a href="#help" className="block hover:underline">1. 什么是飞边与离线分切？</a>
                <a href="#help" className="block hover:underline">2. 各类瓦楞和纸张克重计算公式</a>
                <a href="#help" className="block hover:underline">3. 如何提交我的纸箱摆板工单？</a>
              </div>
            </div>
          )}
        </div>

        {/* User Account Section */}
        <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
          <div className="text-right hidden lg:block">
            <p className="text-xs font-bold text-slate-900">Admin User</p>
            <p className="text-[10px] text-slate-500 font-semibold">System Manager</p>
          </div>
          <div className="relative group">
            <img
              alt="User Avatar"
              className="w-8 h-8 rounded-full bg-slate-200 border border-slate-200 cursor-pointer hover:border-blue-600 transition-colors"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7_KTQG463Iq9ftOsmtUCuDLEF-xFRSGH9DJDCbeWJxWhNgXlpjYCrFlJC3nLmeJe5R-ggmCLgFrpL0WykYsVIpFvMqpd9aKVvG60odpJqr6_dmzTmpuES_EAd6eY2hMVCtcUDnto7XF243lxmNYihZ1hGzAtQquDIHbo4PvnWQFgz4Vgt3TNcwG1CBDi51_99kmlVTIq1bMOMpByUF_YCT98PipkL6whfgaUJbIfyxdBgy-suSOGt32dhln11JQK7dEuiJlF0xQfz"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
