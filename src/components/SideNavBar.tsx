import React from 'react';
import { Search, Wrench, Settings, LogOut, Factory } from 'lucide-react';
import { ActiveScreen } from '../types';

interface SideNavBarProps {
  activeScreen: ActiveScreen;
  onScreenChange: (screen: ActiveScreen, toolType?: string) => void;
  onOpenSettings?: () => void;
  onLogout?: () => void;
}

export default function SideNavBar({
  activeScreen,
  onScreenChange,
  onOpenSettings,
  onLogout
}: SideNavBarProps) {
  return (
    <aside className="flex flex-col h-screen fixed left-0 top-0 overflow-y-auto bg-slate-900 text-slate-100 border-r border-slate-800 shadow-sm w-[240px] z-50 transition-all duration-300">
      {/* Brand Header */}
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-10 h-10 bg-blue-500 text-white rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
          <Factory className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white tracking-tight leading-none font-headline">Enterprise Admin</h1>
          <p className="text-[10px] text-blue-400 uppercase tracking-wider mt-1.5 font-semibold">Management System</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 mt-6 space-y-4">
        {/* Category block 1 */}
        <div>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3 px-2">核心业务</p>
          <a
            href="#"
            id="nav-query"
            onClick={(e) => {
              e.preventDefault();
              onScreenChange('query');
            }}
            className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 group rounded-xl ${
              activeScreen === 'query'
                ? 'bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/10'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Search className="w-5 h-5 transition-transform group-hover:scale-105" />
            <span className="text-sm font-medium">施工单查询</span>
          </a>
        </div>

        {/* Category block 2 */}
        <div>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3 px-2">系统支持</p>
          <a
            href="#"
            id="nav-tools"
            onClick={(e) => {
              e.preventDefault();
              onScreenChange('tools');
            }}
            className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 group rounded-xl ${
              activeScreen === 'tools'
                ? 'bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/10'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Wrench className="w-5 h-5 transition-transform group-hover:rotate-12" />
            <span className="text-sm font-medium">常用工具</span>
          </a>
        </div>
      </nav>

      {/* Footer Actions */}
      <div className="p-4 border-t border-slate-800 space-y-4">
        {/* Support controls */}
        <div className="space-y-1">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (onOpenSettings) onOpenSettings();
            }}
            className="flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors text-sm font-medium"
          >
            <Settings className="w-4.5 h-4.5" />
            <span>Settings</span>
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (onLogout) onLogout();
            }}
            className="flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-rose-450 hover:bg-rose-950/20 rounded-lg transition-colors text-sm font-medium"
          >
            <LogOut className="w-4.5 h-4.5" />
            <span>Logout</span>
          </a>
        </div>

        {/* User Card */}
        <div className="bg-slate-800 rounded-xl p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-600 overflow-hidden">
            <img
              alt="User Avatar"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7_KTQG463Iq9ftOsmtUCuDLEF-xFRSGH9DJDCbeWJxWhNgXlpjYCrFlJC3nLmeJe5R-ggmCLgFrpL0WykYsVIpFvMqpd9aKVvG60odpJqr6_dmzTmpuES_EAd6eY2hMVCtcUDnto7XF243lxmNYihZ1hGzAtQquDIHbo4PvnWQFgz4Vgt3TNcwG1CBDi51_99kmlVTIq1bMOMpByUF_YCT98PipkL6whfgaUJbIfyxdBgy-suSOGt32dhln11JQK7dEuiJlF0xQfz"
            />
          </div>
          <div>
            <p className="text-white text-xs font-bold font-headline leading-none">管理员</p>
            <p className="text-slate-500 text-[10px] mt-1">工厂中心部</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
