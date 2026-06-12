import React, { useState, useMemo } from 'react';
import { Calculator, HelpCircle, FileText, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { PaperCalculationInput } from '../../types';

export default function PaperCalculator() {
  const [inputs, setInputs] = useState<PaperCalculationInput>({
    paperWeight: 300,
    boxLength: 400,
    boxWidth: 300,
    boxHeight: 300,
    boxPlies: 3,
    fluteType: 'B楞',
    quantity: 1000
  });

  const results = useMemo(() => {
    const { paperWeight, boxLength, boxWidth, boxHeight, boxPlies, quantity } = inputs;
    
    // Unfolded dimensions calculation (industry standard RSC draft box)
    // Unfolded Length = (Length + Width) * 2 + Joint gap (50mm for double wall stitch)
    const flatLength = (boxLength + boxWidth) * 2 + 50; 
    // Unfolded Width = Width + Height + flaps (usually half-width on top and half-width on bottom + trim)
    const flatWidth = boxHeight + boxWidth + 10; 

    const flatAreaM2 = (flatLength * flatWidth) / 1000000;
    
    // Core weight multiplier based on plies
    const plyMultiplier = boxPlies === 3 ? 1.45 : boxPlies === 5 ? 2.15 : 2.95;
    
    const singleWeightKg = (flatAreaM2 * (paperWeight / 1000)) * plyMultiplier;
    const totalWeightKg = singleWeightKg * quantity;

    // Safety structural aspect ratio evaluation
    const ratio = boxLength / boxWidth;
    let ratioAlert = '规格比例合理';
    let status: 'success' | 'warning' | 'danger' = 'success';
    if (ratio > 2.5) {
      ratioAlert = '长宽比过大 (建议优化长宽比例以增加抗压强度)';
      status = 'warning';
    } else if (ratio < 0.5) {
      ratioAlert = '长宽比过小 (容易在装载时倾翻)';
      status = 'warning';
    }

    if (boxHeight > 1200) {
      ratioAlert = '纸箱高度超出标准，生产线可能需要降速生产';
      status = 'warning';
    }

    // Material cost simulation
    const paperPricePerTon = 4800; // Average industrial kraftliner, yuan per ton
    const estimatedCost = (totalWeightKg / 1000) * paperPricePriceMultiplier(inputs.fluteType) * paperPricePerTon;

    return {
      flatLength,
      flatWidth,
      flatAreaM2: flatAreaM2.toFixed(3),
      singleWeightG: (singleWeightKg * 1000).toFixed(1),
      totalWeightKg: totalWeightKg.toFixed(1),
      ratioAlert,
      status,
      estimatedCost: estimatedCost.toFixed(2)
    };
  }, [inputs]);

  function paperPricePriceMultiplier(flute: string) {
    switch (flute) {
      case 'A楞': return 1.1;
      case 'B楞': return 1.05;
      case 'C楞': return 1.08;
      case 'E楞': return 1.15;
      case 'BC楞': return 1.25;
      case 'AB楞': return 1.30;
      default: return 1.0;
    }
  }

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900 font-headline">纸&纸箱包装参数核算</h4>
          <p className="text-[11px] text-slate-500">计算纸箱展开版面尺寸、克重占比、纸张吨位消耗与用料预算报价</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left pane: inputs */}
        <div className="space-y-4">
          <h5 className="text-xs font-bold text-slate-950 uppercase tracking-wider mb-2">输入纸箱及原纸配置</h5>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">原纸克重 (g/㎡)</label>
              <input
                type="number"
                value={inputs.paperWeight}
                onChange={e => setInputs(prev => ({ ...prev, paperWeight: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">层数 (Plies)</label>
              <select
                value={inputs.boxPlies}
                onChange={e => setInputs(prev => ({ ...prev, boxPlies: Number(e.target.value) as 3|5|7 }))}
                className="w-full bg-white border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 outline-none"
              >
                <option value={3}>3层瓦楞 (单瓦帘)</option>
                <option value={5}>5层瓦楞 (双瓦帘)</option>
                <option value={7}>7层瓦楞 (三瓦帘)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">纸箱长 (mm)</label>
              <input
                type="number"
                value={inputs.boxLength}
                onChange={e => setInputs(prev => ({ ...prev, boxLength: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">纸箱宽 (mm)</label>
              <input
                type="number"
                value={inputs.boxWidth}
                onChange={e => setInputs(prev => ({ ...prev, boxWidth: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">纸箱高 (mm)</label>
              <input
                type="number"
                value={inputs.boxHeight}
                onChange={e => setInputs(prev => ({ ...prev, boxHeight: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">瓦楞型号</label>
              <select
                value={inputs.fluteType}
                onChange={e => setInputs(prev => ({ ...prev, fluteType: e.target.value }))}
                className="w-full bg-white border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 outline-none"
              >
                <option value="A楞">A楞 (高抗压型)</option>
                <option value="B楞">B楞 (抗冲击型)</option>
                <option value="C楞">C楞 (综合通用型)</option>
                <option value="E楞">E楞 (高精美彩印型)</option>
                <option value="BC楞">BC楞 (五层重型组合)</option>
                <option value="AB楞">AB楞 (五层超强重型)</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1 font-semibold">单次生产数量 (个)</label>
              <input
                type="number"
                step="100"
                value={inputs.quantity}
                onChange={e => setInputs(prev => ({ ...prev, quantity: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1 text-xs text-slate-900 outline-none"
              />
            </div>
          </div>

          {/* Alert check message */}
          <div className={`p-3 rounded-lg border flex gap-2.5 text-xs font-semibold ${
            results.status === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}>
            {results.status === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
            )}
            <div>
              <p className="font-bold">配方比例结构评估:</p>
              <p className="font-normal mt-0.5">{results.ratioAlert}</p>
            </div>
          </div>
        </div>

        {/* Right pane: results */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4">
          <h5 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">算纸量参数 analysis 结果</h5>
          
          <div className="space-y-3.5 divide-y divide-slate-100">
            <div className="flex justify-between items-center text-xs pt-1">
              <span className="text-slate-500 font-semibold">展开大底尺寸 Length x Width</span>
              <span className="font-bold text-slate-900 font-mono">
                {results.flatLength}mm × {results.flatWidth}mm
              </span>
            </div>

            <div className="flex justify-between items-center text-xs pt-2">
              <span className="text-slate-500 font-semibold">展开单张板料面积</span>
              <span className="font-bold text-blue-600 font-mono">{results.flatAreaM2} ㎡</span>
            </div>

            <div className="flex justify-between items-center text-xs pt-2">
              <span className="text-slate-500 font-semibold">预估单个纸箱克重</span>
              <span className="font-bold text-slate-900 font-mono">{results.singleWeightG} g</span>
            </div>

            <div className="flex justify-between items-center text-xs pt-2">
              <span className="text-slate-500 font-semibold">总用纸总吨位预估</span>
              <span className="font-bold text-red-700 font-mono">{(Number(results.totalWeightKg) / 1000).toFixed(3)} 吨 ({results.totalWeightKg} kg)</span>
            </div>

            <div className="flex justify-between items-center text-xs pt-2">
              <span className="text-slate-500 font-semibold">预计瓦楞原纸参考材料成本</span>
              <span className="font-bold text-slate-900 font-mono text-sm">¥ {Number(results.estimatedCost).toLocaleString()} 元</span>
            </div>
          </div>

          {/* Blueprint schematic drawing */}
          <div className="border border-slate-200 bg-white rounded-xl p-3 text-center space-y-1 mt-3">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">纸箱三维展平切割方案图</p>
            <div className="flex justify-center items-center h-28 relative">
              {/* Outer sheet sheet simulation with markings */}
              <div className="w-56 h-20 border border-slate-300 border-dashed bg-slate-50 flex items-center justify-center text-[10px] font-mono text-slate-500 relative">
                {/* Visual grid splits */}
                <div className="absolute top-0 bottom-0 left-12 border-r border-dashed border-red-300"></div>
                <div className="absolute top-0 bottom-0 left-28 border-r border-dashed border-red-300"></div>
                <div className="absolute top-0 bottom-0 left-40 border-r border-dashed border-red-300"></div>
                <div className="absolute top-0 bottom-0 left-52 border-r border-dashed border-red-300"></div>
                <div className="absolute top-4 bottom-4 left-0 right-0 border-t border-b border-dashed border-blue-200 bg-white/40 flex items-center justify-center">
                  <span className="text-[10px] bg-white px-2 py-0.5 rounded shadow-xs relative z-10 text-slate-700">
                    侧面版板展开区 ({inputs.boxLength} x {inputs.boxWidth})
                  </span>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-slate-500">主裁片: {inputs.boxLength}x{inputs.boxWidth}mm | 重叠胶舌边: 50mm</p>
          </div>
        </div>
      </div>
    </div>
  );
}
