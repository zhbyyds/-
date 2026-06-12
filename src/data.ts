import { ConstructionOrder } from './types';

export const initialOrders: ConstructionOrder[] = [
  {
    id: 'SGD26051275',
    date: '2026-05-12',
    customerOrderNo: '—',
    customerName: 'LKX',
    productName: '冠豪68g1545mm三防热敏(SL508A型)(白)(国产)+力科信38g1545mm白格拉辛硅油纸(江河涂热胶专用)(国产)',
    orderQuantity: 15300,
    materialDetails: [
      '冠豪68g1545mm三防热敏(SL508A型)(白)(国产)',
      '力科信38g1545mm白格拉辛硅油纸(江河涂热胶专用)(国产)'
    ],
    materialLengths: ['15300', '15300'],
    processingRequirements: '涂胶：嘉好热熔胶2028JD，胶量14-16g, 最低胶量14g，胶面宽1535mm\n分切：两边飞边，离线分切',
    slittingSolution: '总长:15300米, 每卷:4500米\n2.5+510*3+2.5=1535;',
    remarks: 'SGD26051224||SSF'
  },
  {
    id: 'SGD26051276',
    date: '2026-05-13',
    customerOrderNo: 'K88231',
    customerName: 'ABC Pack',
    productName: '哑银PET 50u 1070mm + 格拉辛底纸 (进口)',
    orderQuantity: 8500,
    materialDetails: [
      '哑银PET 50u 1070mm',
      '格拉辛底纸 80g'
    ],
    materialLengths: ['8500', '8500'],
    processingRequirements: '水胶：透明水胶，胶量18g±2g\n分切：四边整齐',
    slittingSolution: '总长:8500米, 每卷:2000米\n535*2=1070',
    remarks: '紧急单'
  },
  {
    id: 'SGD26051277',
    date: '2026-05-14',
    customerOrderNo: '—',
    customerName: 'Zhongshan Tech',
    productName: '合成纸(PP) 80u 1030mm + 蓝格拉辛 (国产)',
    orderQuantity: 12000,
    materialDetails: [
      'PP合成纸 80u',
      '蓝格拉辛底纸'
    ],
    materialLengths: ['12000'],
    processingRequirements: '涂胶：热熔胶 20g\n分切：单卷直切',
    slittingSolution: '1030*1',
    remarks: '—'
  },
  {
    id: 'SGD26051278',
    date: '2026-05-15',
    customerOrderNo: 'PO-99120',
    customerName: 'SGS Logistics',
    productName: '铜版纸 80g 1090mm + 73g黄格拉辛底纸(加粘胶)',
    orderQuantity: 20000,
    materialDetails: [
      '太阳80g自粘铜版纸1090mm',
      '加粘型熔胶底纸 73g'
    ],
    materialLengths: ['20000', '20000'],
    processingRequirements: '涂胶：超粘热熔胶，胶量22g±1g，全幅涂胶\n分切：在线分切',
    slittingSolution: '总长:20000米, 每卷:5000米\n5 + 540 * 2 + 5 = 1090',
    remarks: '加急，送货要求高'
  },
  {
    id: 'SGD26051279',
    date: '2026-05-15',
    customerOrderNo: 'CUST-8837',
    customerName: 'Guangdong Elec',
    productName: '亮白PET 50u 1000mm + 白格 80g',
    orderQuantity: 5000,
    materialDetails: [
      '亮白PET 50u 1000mm',
      '格拉辛底纸（白） 80g'
    ],
    materialLengths: ['5000', '5000'],
    processingRequirements: '涂胶：高粘性压敏胶 15g，两边不套胶\n分切：切成2个拼板',
    slittingSolution: '总长:5000米\n2 + 496 * 2 + 2 = 1000',
    remarks: '防静电处理'
  },
  {
    id: 'SGD26051280',
    date: '2026-05-16',
    customerOrderNo: '—',
    customerName: 'Xiamen Paper',
    productName: '普通热敏纸面 75g 1200mm + 黄硅纸 85g',
    orderQuantity: 18000,
    materialDetails: [
      '金东75g普通非热敏纸1200mm',
      '江河85g黄硅油纸（涂低粘胶）'
    ],
    materialLengths: ['18000', '18000'],
    processingRequirements: '涂胶：水性丙烯酸酯胶 12g，低温胶水\n分切：无飞边收卷',
    slittingSolution: '总长:18000米, 每卷:6000米\n400 * 3 = 1200',
    remarks: '出口订单，需防潮包装'
  },
  {
    id: 'SGD26051281',
    date: '2026-05-17',
    customerOrderNo: 'K11204',
    customerName: 'BestPack Inc.',
    productName: '消银龙PET 25u 1070mm + 双玻 100g 硅油纸',
    orderQuantity: 9500,
    materialDetails: [
      '消银龙PET 25u 1070mm',
      '进口双面玻底 100g'
    ],
    materialLengths: ['9500', '9500'],
    processingRequirements: '涂胶：嘉好2040JD胶水，涂胶量12-14g，两套留空边15mm\n分切：对切',
    slittingSolution: '15 + 520 * 2 + 15 = 1070',
    remarks: '表面电晕处理'
  },
  {
    id: 'SGD26051282',
    date: '2026-05-18',
    customerOrderNo: '—',
    customerName: 'Yonghe Print',
    productName: '哑面合成纸 60u 960mm + 蓝格 62g',
    orderQuantity: 14000,
    materialDetails: [
      '哑面PP合成纸 60u 960mm',
      '蓝明格拉辛 62g'
    ],
    materialLengths: ['14000', '14000'],
    processingRequirements: '涂胶：轮胎粘胶，胶量24g±1.5g，胶面有网格网纹\n分切：整齐收卷',
    slittingSolution: '总长:14000米, 每卷:3500米\n320 * 3 = 960',
    remarks: '轮胎标贴专用'
  },
  {
    id: 'SGD26051283',
    date: '2026-05-18',
    customerOrderNo: 'P-30249',
    customerName: 'Huaxia Commerce',
    productName: '亮银龙PET 50u 1080mm + 白格 80g',
    orderQuantity: 6200,
    materialDetails: [
      '亮银龙PET 50u 1080mm',
      '白格拉辛底纸 80g'
    ],
    materialLengths: ['6200'],
    processingRequirements: '涂胶：透明聚酯压敏胶 16g，平滑无皱褶\n分切：全幅收卷',
    slittingSolution: '1080 * 1 = 1080',
    remarks: '客户自驾提货'
  },
  {
    id: 'SGD26051284',
    date: '2026-05-19',
    customerOrderNo: '—',
    customerName: 'Shanghai Win Packaging',
    productName: '格拉辛硅油纸 60g 1500mm + 白面卡 150g',
    orderQuantity: 11000,
    materialDetails: [
      '格拉辛防粘纸(60g)(白)',
      '双面板白卡(150g)'
    ],
    materialLengths: ['11000', '11000'],
    processingRequirements: '高透水溶胶 14g，两端无残留飞边\n分切：四卷等分分切',
    slittingSolution: '总长:11000米\n2.5 + 372 * 4 + 4.5 = 1500',
    remarks: '高精度分切'
  },
  {
    id: 'SGD26051285',
    date: '2026-05-20',
    customerOrderNo: 'K661247',
    customerName: 'FastLog Group',
    productName: '冠豪三防热敏 70g 1040mm + 蓝格 60g',
    orderQuantity: 24000,
    materialDetails: [
      '冠豪70g三防热敏纸 1040mm',
      '国内顶级蓝格拉辛 60g'
    ],
    materialLengths: ['24000', '24000'],
    processingRequirements: '涂胶：优质通用热熔胶，胶量15g，高剥离力\n分切：5卷分切',
    slittingSolution: '4 + 204 * 5 + 4 = 1040',
    remarks: '长期供应大客户'
  },
  {
    id: 'SGD26051286',
    date: '2026-05-21',
    customerOrderNo: '—',
    customerName: 'Double Win',
    productName: '双玻防粘拉辛 80g 1260mm + 铜版纸 90g',
    orderQuantity: 7200,
    materialDetails: [
      '太阳双玻格拉辛底纸 80g',
      '金太阳优质铜版纸 90g'
    ],
    materialLengths: ['7200', '7200'],
    processingRequirements: '涂胶：嘉好耐高温热熔胶，胶量18g\n分切：三分切',
    slittingSolution: '5 + 416 * 3 + 5 = 1260',
    remarks: '耐温测试需要通过120度'
  }
];

export const recentToolsList = [
  {
    id: '01',
    title: '纸&纸箱计算器 v2.4',
    access: '2小时前',
    type: 'paper'
  },
  {
    id: '02',
    title: '分切方案生成器',
    access: '昨天',
    type: 'slitting'
  }
];
