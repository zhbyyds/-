export interface ConstructionOrder {
  id: string; // 施工单号 (e.g., SGD26051275)
  date: string; // 可选日期 (yyyy-MM-dd)
  customerOrderNo: string; // 客户单号 (e.g., K88231 or '—')
  customerName: string; // 客户名称 (e.g., LKX)
  productName: string; // 产品名称
  orderQuantity: number; // 订单数量
  materialDetails: string[]; // 施工单材料
  materialLengths: string[]; // 材料米数
  processingRequirements: string; // 加工要求
  slittingSolution: string; // 分切方案
  remarks: string; // 备注
}

export interface SearchFilters {
  date: string;
  orderNo: string;
  searchType: '施工单号' | '客户单号';
  keyword: string;
}

export type ActiveScreen = 'query' | 'tools';

export interface PaperCalculationInput {
  paperWeight: number; // g/m²
  boxLength: number; // mm
  boxWidth: number; // mm
  boxHeight: number; // mm
  boxPlies: 3 | 5 | 7;
  fluteType: string;
  quantity: number;
}

export interface PrintSizeCalculationInput {
  flatLength: number;
  flatWidth: number;
  pagesLayout: number; // e.g. 2, 4, 8 etc.
  gripperMargin: number; // mm
  pullGaugeMargin: number; // mm
  maxPressWidth: number; // mm
}

export interface SlittingInput {
  parentRollWidth: number;
  targetWidth: number;
  sliceCount: number;
  trimMargin: number; // Both sides total or single side? Usually 2-side trim, e.g. 2.5mm each
}

export interface PalletBoardingInput {
  cartonLength: number;
  cartonWidth: number;
  cartonHeight: number;
  palletWidth: number;
  palletLength: number;
  maxStackHeight: number;
}
