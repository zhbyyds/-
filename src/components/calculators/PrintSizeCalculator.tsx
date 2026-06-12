import React, { useState, useMemo } from 'react';
import { Ruler, AlertCircle, RefreshCw, Layers } from 'lucide-react';
import { PrintSizeCalculationInput } from '../../types';

export default function PrintSizeCalculator() {
  const [inputs, setInputs] = useState<PrintSizeCalculationInput>({
    flatLength: 210,
    flatWidth: 145,
    pagesLayout: 4,
    gripperMargin: 10,
    pullGaugeMargin: 5,
    maxPressWidth: 1020
  });

  const calculation = useMemo(() => {
    const { flatLength, flatWidth, pagesLayout, gripperMargin, pullGaugeMargin, maxPressWidth } = inputs;
    
    // Determine grid rows and cols based on pagesLayout
    let cols = 2;
    let rows = 2;
    if (pagesLayout === 1) { cols = 1; rows = 1; }
    else if (pagesLayout === 2) { cols = 2; rows = 1; }
    else if (pagesLayout === 4) { cols = 2; rows = 2; }
    else if (pagesLayout === 8) { cols = 4; rows = 2; }
    else if (pagesLayout === 12) { cols = 4; rows = 3; }
    else if (pagesLayout === 16) { cols = 4; rows = 4; }

    // Printable size total
    const contentWidth = flatLength * cols;
    const contentHeight = flatWidth * rows;

    // Total required paper (including margins)
    const totalRequiredWidth = contentWidth + (pullGaugeMargin * 2);
    const totalRequiredHeight = contentHeight + gripperMargin + 5; // adding 5mm trailing edge

    const productAreaSingle = flatLength * flatWidth;
    const totalProductArea = productAreaSingle * pagesLayout;
    const totalPaperArea = totalRequiredWidth * totalRequiredHeight;

    const utilization = totalPaperArea > 0 ? (totalProductArea / totalPaperArea) * 100 : 0;

    let warning = '';
    if (totalRequiredWidth > maxPressWidth) {
      warning = `排版宽度 (${totalRequiredWidth}mm) 超出印刷机最大进纸宽度限制 (${maxPressWidth}mm)，请调整拼数或拼版方向。`;
    }

    return {
      cols,
      rows,
      contentWidth,
      contentHeight,
      totalRequiredWidth,
      totalRequiredHeight,
      totalProductArea,
      totalPaperArea,
      utilization: utilization.toFixed(1),
      warning
    };
  }, [inputs]);

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
          <Ruler className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900 font-headline">印刷排片尺寸与开数计算器</h4>
          <p className="text-[11px] text-slate-500">根据印刷产品展开尺寸、拼数配置以及印刷机咬口要求，规划并核算最省料的纸张开料方案</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Input */}
        <div className="space-y-4">
          <h5 className="text-xs font-bold text-slate-950 uppercase tracking-wider mb-2">排印方案参数配置</h5>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">产品展开长 (L, mm)</label>
              <input
                type="number"
                value={inputs.flatLength}
                onChange={e => setInputs(prev => ({ ...prev, flatLength: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">产品展开宽 (W, mm)</label>
              <input
                type="number"
                value={inputs.flatWidth}
                onChange={e => setInputs(prev => ({ ...prev, flatWidth: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">印刷拼版数 (张/贴)</label>
              <select
                value={inputs.pagesLayout}
                onChange={e => setInputs(prev => ({ ...prev, pagesLayout: Number(e.target.value) }))}
                className="w-full bg-white border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value={1}>单拼 (1 拼)</option>
                <option value={2}>双拼 (2 拼)</option>
                <option value={4}>4拼 (2x2 网格)</option>
                <option value={8}>8拼 (4x2 网格)</option>
                <option value={12}>12拼 (4x3 网格)</option>
                <option value={16}>16拼 (4x4 网格)</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">印刷机最大宽 (mm)</label>
              <input
                type="number"
                value={inputs.maxPressWidth}
                onChange={e => setInputs(prev => ({ ...prev, maxPressWidth: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">留空咬口尺寸 (mm)</label>
              <input
                type="number"
                value={inputs.gripperMargin}
                onChange={e => setInputs(prev => ({ ...prev, gripperMargin: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">拉规侧边留白 (mm)</label>
              <input
                type="number"
                value={inputs.pullGaugeMargin}
                onChange={e => setInputs(prev => ({ ...prev, pullGaugeMargin: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
            </div>
          </div>

          {inputs.flatLength && inputs.flatWidth && (
            <div className="text-[11px] text-slate-500 bg-slate-50 rounded-xl p-3 leading-relaxed border border-slate-200">
              * 注：拼版网格为 <b className="text-slate-800">{calculation.cols}列 × {calculation.rows}行</b>。
              系统会自动将大进纸高度上增加 咬口 {inputs.gripperMargin}mm 以及拉规两侧各 {inputs.pullGaugeMargin}mm。
            </div>
          )}

          {calculation.warning && (
            <div className="p-3 bg-red-50 text-red-800 border border-red-200 rounded-xl flex gap-2 text-xs font-semibold">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
              <div>
                <p className="font-bold">机规报警:</p>
                <p className="font-normal mt-0.5">{calculation.warning}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Output Card */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">拼版成品率及纸料参数</h5>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-white border border-slate-200 p-3 rounded-xl text-center">
                <span className="text-[10px] text-slate-400 block">开纸宽度 (Feed Width)</span>
                <span className="text-sm font-bold text-slate-900 font-mono">
                  {calculation.totalRequiredWidth} mm
                </span>
              </div>
              <div className="bg-white border border-slate-200 p-3 rounded-xl text-center">
                <span className="text-[10px] text-slate-400 block">开纸高度 (Feed Height)</span>
                <span className="text-sm font-bold text-slate-900 font-mono">
                  {calculation.totalRequiredHeight} mm
                </span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-650">
              <div className="flex justify-between">
                <span>排印图形净尺寸:</span>
                <span className="font-semibold text-slate-800">{calculation.contentWidth}mm x {calculation.contentHeight}mm</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-slate-200 pt-1">
                <span>单张成品净面积:</span>
                <span className="font-mono text-slate-800">{(calculation.totalProductArea / 1000000).toFixed(4)} ㎡</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-slate-200 pt-1">
                <span>开版纸原料面积:</span>
                <span className="font-mono text-slate-800">{(calculation.totalPaperArea / 1000000).toFixed(4)} ㎡</span>
              </div>
              <div className="flex justify-between items-center border-t border-slate-200 pt-2 text-sm font-bold">
                <span className="text-slate-800">版材纸料利用率:</span>
                <span className={`${Number(calculation.utilization) > 80 ? 'text-blue-600' : 'text-amber-600'} font-mono`}>
                  {calculation.utilization} %
                </span>
              </div>
            </div>
          </div>

          {/* SVG Layout nested visualization */}
          <div className="mt-4 border border-slate-200 bg-white rounded-xl p-3 text-center space-y-2">
            <span className="text-[9px] text-slate-400 font-semibold block uppercase">板材进纸拼版咬拉示意图 (Press Layout)</span>
            <div className="flex justify-center items-center h-28 bg-slate-50/50 rounded-lg relative p-1">
              <svg className="w-56 h-24" viewBox="0 0 280 120" preserveAspectRatio="none">
                {/* Total Raw Paper representation */}
                <rect x="5" y="5" width="270" height="110" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
                
                {/* Gripper margin marker (bottom side or top side) */}
                <rect x="5" y="105" width="270" height="10" fill="#fee2e2" opacity="0.6" />
                <text x="140" y="112" fill="#ef4444" fontSize="7" textAnchor="middle" className="font-semibold select-none">
                  咬口区 (Gripper, {inputs.gripperMargin}mm)
                </text>

                {/* Left pull margin */}
                <rect x="5" y="5" width="12" height="100" fill="#fef3c7" opacity="0.6" />
                {/* Right pull margin */}
                <rect x="263" y="5" width="12" height="100" fill="#fef3c7" opacity="0.6" />
                
                {/* Printable main content region */}
                <rect x="17" y="5" width="246" height="100" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.2" />

                {/* Draw layout split boxes inside net area */}
                {Array.from({ length: calculation.rows }).map((_, r) => {
                  const boxH = 100 / calculation.rows;
                  return Array.from({ length: calculation.cols }).map((_, c) => {
                    const boxW = 246 / calculation.cols;
                    const posX = 17 + (c * boxW);
                    const posY = 5 + (r * boxH);
                    return (
                      <g key={`${r}-${c}`}>
                        <rect
                          x={posX + 1.5}
                          y={posY + 1.5}
                          width={boxW - 3}
                          height={boxH - 3}
                          fill="#ffffff"
                          stroke="#3b82f6"
                          strokeWidth="0.8"
                          opacity="0.9"
                        />
                        <text
                          x={posX + boxW / 2}
                          y={posY + boxH / 2 + 3}
                          fill="#1d4ed8"
                          fontSize="7"
                          textAnchor="middle"
                          className="font-bold select-none"
                        >
                          拼-{r * calculation.cols + c + 1}
                        </text>
                      </g>
                    );
                  });
                })}
              </svg>
            </div>
            <div className="flex justify-center gap-4 text-[9px] text-slate-500 font-semibold">
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-[#fef3c7] inline-block rounded-full"></span>拉规端</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-[#fee2e2] inline-block rounded-full"></span>咬口边</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-[#eff6ff] inline-block rounded-full"></span>拼板印面</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
