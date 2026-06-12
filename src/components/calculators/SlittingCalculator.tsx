import React, { useState, useMemo } from 'react';
import { Scissors, AlertCircle, Sparkles, RefreshCw, Layers, CheckCircle, AlertTriangle } from 'lucide-react';
import { SlittingInput } from '../../types';

export default function SlittingCalculator() {
  const [inputs, setInputs] = useState<SlittingInput>({
    parentRollWidth: 1545,
    targetWidth: 510,
    sliceCount: 3,
    trimMargin: 2.5 // each side trim
  });

  const solution = useMemo(() => {
    const { parentRollWidth, targetWidth, sliceCount, trimMargin } = inputs;

    const totalSliced = targetWidth * sliceCount;
    const totalTrim = trimMargin * 2;
    const totalSpent = totalSliced + totalTrim;
    const remainingWaste = parentRollWidth - totalSpent;

    const isOver = totalSpent > parentRollWidth;
    const utilization = (totalSliced / parentRollWidth) * 100;

    let textAlert = '方案核算合格';
    let statusClass = 'text-emerald-700 bg-emerald-50 border-emerald-200';
    let alertIcon: 'success' | 'warning' | 'danger' = 'success';
    
    if (isOver) {
      textAlert = '拼装超宽 (分切规格之和超出卷材原纸宽度！)';
      statusClass = 'text-red-700 bg-red-50 border-red-200';
      alertIcon = 'danger';
    } else if (remainingWaste > 100) {
      textAlert = '余料过宽 (其余余料有较大浪费，建议调整拼数或物料规格)';
      statusClass = 'text-amber-700 bg-amber-50 border-amber-200';
      alertIcon = 'warning';
    }

    // Generate output math standard description
    // e.g. for SGD26051275: 2.5 + 510*3 + 2.5 = 1535 (Remaining 10 is waste /飛边)
    const formulaString = `${trimMargin} + ${targetWidth} * ${sliceCount} + ${trimMargin} + (余料:${remainingWaste > 0 ? remainingWaste : 0}) = ${parentRollWidth}mm`;

    return {
      totalSliced,
      totalTrim,
      remainingWaste,
      isOver,
      utilization: utilization.toFixed(2),
      textAlert,
      statusClass,
      alertIcon,
      formulaString
    };
  }, [inputs]);

  // Quick select items
  const presetParentRolls = [1545, 1260, 1200, 1070, 1030, 960];
  const presetTargetWidths = [510, 535, 416, 400, 320, 204];

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
          <Scissors className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900 font-headline">卷材分切及大轴放料排产计算</h4>
          <p className="text-[11px] text-slate-500">计算多规格宽卷分切的最优路径、对切排刀公式与边角余料收卷比率</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Control Input */}
        <div className="space-y-4">
          <h5 className="text-xs font-bold text-slate-950 uppercase tracking-wider mb-2">大卷轴及分切设置</h5>

          {/* Quick presets row */}
          <div>
            <span className="text-[10px] text-slate-400 font-bold block uppercase mb-1">主轴原纸规格常备大轴</span>
            <div className="flex flex-wrap gap-1.5">
              {presetParentRolls.map(w => (
                <button
                  key={w}
                  onClick={() => setInputs(prev => ({ ...prev, parentRollWidth: w }))}
                  className={`px-2 py-1 rounded-lg text-[10px] font-mono cursor-pointer transition-all ${
                    inputs.parentRollWidth === w
                      ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/10'
                      : 'bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-650'
                  }`}
                >
                  {w}mm
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">母大轴原纸宽度 (mm)</label>
              <input
                type="number"
                value={inputs.parentRollWidth}
                onChange={e => setInputs(prev => ({ ...prev, parentRollWidth: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 outline-none font-mono"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">边沿飞边留白 (单侧, mm)</label>
              <input
                type="number"
                step="0.5"
                value={inputs.trimMargin}
                onChange={e => setInputs(prev => ({ ...prev, trimMargin: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 outline-none font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">目标分切宽度 (mm)</label>
              <input
                type="number"
                value={inputs.targetWidth}
                onChange={e => setInputs(prev => ({ ...prev, targetWidth: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 outline-none font-mono"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">分切卷材个数 (刀数)</label>
              <input
                type="number"
                value={inputs.sliceCount}
                onChange={e => setInputs(prev => ({ ...prev, sliceCount: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 outline-none font-mono"
              />
            </div>
          </div>

          {/* Quick preset targets */}
          <div>
            <span className="text-[10px] text-slate-400 font-bold block uppercase mb-1 font-sans">成品常备分切规格快捷</span>
            <div className="flex flex-wrap gap-1.5">
              {presetTargetWidths.map(w => (
                <button
                  key={w}
                  onClick={() => setInputs(prev => ({ ...prev, targetWidth: w }))}
                  className={`px-2 py-1 rounded-lg text-[10px] font-mono cursor-pointer transition-all ${
                    inputs.targetWidth === w
                      ? 'bg-slate-900 text-white font-bold border border-slate-800'
                      : 'bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-650'
                  }`}
                >
                  {w}mm
                </button>
              ))}
            </div>
          </div>

          {/* Alert check message */}
          <div className={`p-3 rounded-xl border flex gap-2.5 text-xs font-semibold ${solution.statusClass}`}>
            {solution.alertIcon === 'success' ? (
              <CheckCircle className="w-5 h-5 shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 shrink-0" />
            )}
            <div>
              <p className="font-bold">排刀分切合理性评估:</p>
              <p className="font-normal mt-0.5">{solution.textAlert}</p>
            </div>
          </div>
        </div>

        {/* Right Output results with interactive schematic */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h5 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">算刀排版结果</h5>
            
            <div className="space-y-3 divide-y divide-slate-100">
              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-slate-500 font-semibold">分切公式方案</span>
                <span className="font-bold text-slate-950 font-mono text-[11px] bg-white border border-slate-200 px-2 py-0.5 rounded-lg shadow-2xs">
                  {solution.formulaString}
                </span>
              </div>

              <div className="flex justify-between items-center text-xs pt-2">
                <span className="text-slate-500 font-semibold">有效产出物料总幅宽</span>
                <span className="font-bold text-slate-900 font-mono">{solution.totalSliced} mm</span>
              </div>

              <div className="flex justify-between items-center text-xs pt-2">
                <span className="text-slate-500 font-semibold">双侧飞边耗损 width</span>
                <span className="font-bold text-slate-600 font-mono">{solution.totalTrim} mm</span>
              </div>

              <div className="flex justify-between items-center text-xs pt-2">
                <span className="text-slate-500 font-semibold">余料损耗宽度 remainder</span>
                <span className={`${solution.remainingWaste < 0 ? 'text-red-700 font-bold' : 'text-slate-900'} font-mono`}>
                  {solution.remainingWaste} mm
                </span>
              </div>

              <div className="flex justify-between items-center text-xs pt-2 text-sm font-bold">
                <span className="text-slate-800">主卷轴原纸得料率</span>
                <span className={`${Number(solution.utilization) > 90 ? 'text-blue-600' : 'text-amber-600'} font-mono`}>
                  {solution.isOver ? '0' : solution.utilization} %
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Horizontal Roll Block Layout */}
          <div className="mt-6 border border-slate-200 bg-white rounded-xl p-4 text-center space-y-1.5">
            <span className="text-[9px] text-slate-400 font-bold block uppercase font-sans">放料收卷分切排刀示意 (Roll Cutting Layout)</span>
            
            <div className="pt-2">
              <div className="w-full h-11 bg-slate-50 rounded-lg relative overflow-hidden flex shadow-inner border border-slate-200">
                {/* Left Trim Margin */}
                {!solution.isOver && (
                  <div
                    className="h-full bg-red-400 flex items-center justify-center shrink-0 border-r border-slate-200"
                    style={{ width: `${Math.max(4, (inputs.trimMargin / inputs.parentRollWidth) * 100)}%` }}
                    title={`飞边: ${inputs.trimMargin}mm`}
                  >
                    <span className="text-[7px] text-white">L</span>
                  </div>
                )}

                {/* Slices loop */}
                {!solution.isOver && Array.from({ length: inputs.sliceCount }).map((_, sIdx) => (
                  <div
                    key={sIdx}
                    className="h-full bg-blue-600 hover:bg-blue-700 hover:scale-y-[1.02] flex items-center justify-center shrink-0 border-r border-white/60 relative transition-all"
                    style={{ width: `${(inputs.targetWidth / inputs.parentRollWidth) * 100}%` }}
                    title={`分切卷-${sIdx+1}: ${inputs.targetWidth}mm`}
                  >
                    <span className="text-[10px] text-white font-bold select-none">{inputs.targetWidth}</span>
                  </div>
                ))}

                {/* Right Trim Margin */}
                {!solution.isOver && (
                  <div
                    className="h-full bg-red-400 flex items-center justify-center shrink-0 border-r border-slate-200"
                    style={{ width: `${Math.max(4, (inputs.trimMargin / inputs.parentRollWidth) * 100)}%` }}
                    title={`飞边: ${inputs.trimMargin}mm`}
                  >
                    <span className="text-[7px] text-white">R</span>
                  </div>
                )}

                {/* Remaining Waste */}
                {!solution.isOver && solution.remainingWaste > 0 && (
                  <div
                    className="h-full bg-amber-400 flex-1 hover:bg-amber-500 transition-colors flex items-center justify-center text-[10px] font-bold text-amber-950"
                    title={`不可用余料: ${solution.remainingWaste}mm`}
                  >
                    {solution.remainingWaste}
                  </div>
                )}

                {solution.isOver && (
                  <div className="w-full h-full bg-rose-100 text-rose-800 font-bold text-xs flex items-center justify-center">
                    规格溢出 (OVERFLOW ERROR)
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-center gap-3 text-[9px] text-slate-500 font-semibold pt-1">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2 bg-red-400 inline-block rounded-sm"></span>飞边 ({solution.totalTrim}mm)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2 bg-blue-600 inline-block rounded-sm"></span>成品切幅 ({solution.totalSliced}mm)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2 bg-amber-400 inline-block rounded-sm"></span>余料 ({solution.remainingWaste > 0 ? solution.remainingWaste : 0}mm)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
