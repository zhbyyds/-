import React, { useState } from 'react';
import { ActiveScreen } from './types';
import SideNavBar from './components/SideNavBar';
import TopNavBar from './components/TopNavBar';
import ConstructionQuery from './components/ConstructionQuery';
import CommonTools from './components/CommonTools';
import { LayoutGrid, Calculator, Ruler, Scissors, Package2, FileText, X, Settings, ArrowRight, Check } from 'lucide-react';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('query');
  
  // Track forced tool expansion on "常用工具" screen
  const [forcedOpenTool, setForcedOpenTool] = useState<string | null>(null);

  // Floating bento apps dropdown menu toggle
  const [showFloatingMenu, setShowFloatingMenu] = useState(false);

  // Settings State
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [companySettings, setCompanySettings] = useState({
    systemTitle: 'Enterprise Admin',
    subTitle: 'Management System',
    colorTheme: 'Precision Enterprise (Default)',
    cacheDuration: '3小时'
  });

  // Handler for sidebar/screen transition
  const handleScreenChange = (screen: ActiveScreen, toolId?: string) => {
    setActiveScreen(screen);
    if (toolId) {
      setForcedOpenTool(toolId);
    }
    setShowFloatingMenu(false);
  };

  const saveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setShowSettingsModal(false);
    }, 1200);
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm('提示: 是否确认安全退出当前企业管理系统？');
    if (confirmLogout) {
      alert('您已安全退出系统，系统将模拟重新刷新载入。');
      window.location.reload();
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans antialiased selection:bg-blue-600/10 selection:text-blue-600">
      
      {/* 1. Left Sidebar Navigation Panel */}
      <SideNavBar
        activeScreen={activeScreen}
        onScreenChange={(screen) => handleScreenChange(screen)}
        onOpenSettings={() => setShowSettingsModal(true)}
        onLogout={handleLogout}
      />

      {/* 2. Main Visual Canvas */}
      <div className="ml-[240px] flex flex-col min-h-screen transition-all duration-300">
        
        {/* Top Header section */}
        <TopNavBar
          activeScreen={activeScreen}
          onScreenChange={(screen) => handleScreenChange(screen)}
        />

        {/* Content Body */}
        <main className="p-6 max-w-7xl w-full mx-auto flex-grow pb-24">
          {activeScreen === 'query' ? (
            <ConstructionQuery />
          ) : (
            <CommonTools
              forcedOpenTool={forcedOpenTool}
              onClearForcedTool={() => setForcedOpenTool(null)}
            />
          )}
        </main>
      </div>

      {/* 3. Floating Quick Tools (Bento Style FAB on Bottom Right) */}
      <div className="fixed bottom-6 right-6 flex flex-col items-end gap-3 z-50">
        {showFloatingMenu && (
          <div className="bg-[#ffffff] border border-[#dee3e8] p-4 rounded-2xl shadow-2xl w-64 animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2.5 mb-2.5">
              <h3 className="text-xs font-bold text-slate-900 font-headline">常用工具 (Quick Tools)</h3>
              <button
                onClick={() => setShowFloatingMenu(false)}
                className="p-1 text-gray-400 hover:text-black rounded"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            
            <ul className="space-y-1">
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScreenChange('tools', 'paper');
                  }}
                  className="flex items-center gap-2.5 p-2 hover:bg-slate-50 text-xs font-semibold rounded-lg text-blue-600 transition-colors"
                >
                  <Calculator className="w-4 h-4" />
                  <span>纸&纸箱计算</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScreenChange('tools', 'print');
                  }}
                  className="flex items-center gap-2.5 p-2 hover:bg-slate-50 text-xs font-semibold rounded-lg text-blue-600 transition-colors"
                >
                  <Ruler className="w-4 h-4" />
                  <span>印刷尺寸计算</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScreenChange('tools', 'slitting');
                  }}
                  className="flex items-center gap-2.5 p-2 hover:bg-slate-50 text-xs font-semibold rounded-lg text-blue-600 transition-colors"
                >
                  <Scissors className="w-4 h-4" />
                  <span>分切方案</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScreenChange('tools', 'boarding');
                  }}
                  className="flex items-center gap-2.5 p-2 hover:bg-slate-50 text-xs font-semibold rounded-lg text-blue-600 transition-colors"
                >
                  <Package2 className="w-4 h-4" />
                  <span>纸箱摆板</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScreenChange('tools', 'files');
                  }}
                  className="flex items-center gap-2.5 p-2 hover:bg-slate-50 text-xs font-semibold rounded-lg text-blue-600 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>共享文件</span>
                </a>
              </li>
            </ul>
          </div>
        )}

        <button
          onClick={() => setShowFloatingMenu(!showFloatingMenu)}
          className="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all group cursor-pointer border border-blue-600/25"
          title="快捷计算工具"
        >
          <LayoutGrid className="w-6 h-6 transition-transform duration-300 group-hover:rotate-45" />
        </button>
      </div>

      {/* 4. Settings Configuration Dialog */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center">
          <div
            onClick={() => setShowSettingsModal(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          ></div>
          <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 w-md max-w-full z-10 animate-in zoom-in-95 duration-150">
            <h4 className="text-sm font-bold text-slate-900 font-headline border-b border-slate-200 pb-3 mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-blue-600" />
              企业系统基础参数属性设定 (Settings)
            </h4>
            
            <form onSubmit={saveSettings} className="space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 block mb-1">主标题名称</label>
                <input
                  type="text"
                  value={companySettings.systemTitle}
                  onChange={e => setCompanySettings(prev => ({ ...prev, systemTitle: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs text-slate-900 outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-500 block mb-1">系统副层描述</label>
                <input
                  type="text"
                  value={companySettings.subTitle}
                  onChange={e => setCompanySettings(prev => ({ ...prev, subTitle: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs text-slate-900 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 block mb-1">系统视觉美学主题</label>
                  <select
                    value={companySettings.colorTheme}
                    onChange={e => setCompanySettings(prev => ({ ...prev, colorTheme: e.target.value }))}
                    className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-xs text-slate-900 outline-none"
                  >
                    <option value="Precision Enterprise (Default)">Precision Teal (默认中国绿湖)</option>
                    <option value="Cosmic Slate (Dark)">Cosmic Slate (浩瀚高冷灰)</option>
                    <option value="Warm Sand (Editorial)">Editorial Warm (米白高级美)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 block mb-1">缓存预载失效阈值</label>
                  <select
                    value={companySettings.cacheDuration}
                    onChange={e => setCompanySettings(prev => ({ ...prev, cacheDuration: e.target.value }))}
                    className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-xs text-slate-900 outline-none"
                  >
                    <option value="1小时">1小时</option>
                    <option value="3小时">3小时 (推荐)</option>
                    <option value="24小时">24小时</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 text-xs pt-4 border-t border-gray-100 mt-6">
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(false)}
                  className="px-4 py-2 bg-slate-50 text-slate-700 border border-slate-300 rounded-lg font-semibold hover:bg-slate-100 cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg font-bold flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  {saveSuccess ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>配置成功保存！</span>
                    </>
                  ) : (
                    <span>保存设定</span>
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
