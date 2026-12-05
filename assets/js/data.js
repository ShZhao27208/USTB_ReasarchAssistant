/* ============================================================
   贝壳研助手 · 种子数据
   化学品字段取自 PubChem / 《危险化学品目录（2015版）》
   ============================================================ */

window.CHEMICALS = [
  {
    cid: 702, name: '乙醇', en: 'Ethanol', cas: '64-17-5', formula: 'C2H6O', mw: 46.07,
    aliases: ['酒精', '无水乙醇'],
    ghs: { pictograms: ['GHS02'], signal: 'Danger', codes: ['H225'] },
    appearance: '无色透明液体，有酒香刺激味',
    un: 'UN 1170', control: null
  },
  {
    cid: 180, name: '丙酮', en: 'Acetone', cas: '67-64-1', formula: 'C3H6O', mw: 58.08,
    aliases: ['二甲基酮', 'propan-2-one'],
    ghs: { pictograms: ['GHS02', 'GHS07'], signal: 'Danger', codes: ['H225', 'H319', 'H336'] },
    appearance: '无色液体，有特殊气味',
    un: 'UN 1090', control: 'precursor3'
  },
  {
    cid: 887, name: '甲醇', en: 'Methanol', cas: '67-56-1', formula: 'CH4O', mw: 32.04,
    aliases: ['木醇', '木精'],
    ghs: { pictograms: ['GHS02', 'GHS06', 'GHS08'], signal: 'Danger', codes: ['H225', 'H301', 'H311', 'H331', 'H370'] },
    appearance: '无色透明液体，有刺激性气味',
    un: 'UN 1230', control: null
  },
  {
    cid: 1118, name: '硫酸', en: 'Sulfuric acid', cas: '7664-93-9', formula: 'H2SO4', mw: 98.08,
    aliases: ['浓硫酸', '发烟硫酸'],
    ghs: { pictograms: ['GHS05'], signal: 'Danger', codes: ['H314'] },
    appearance: '无色油状液体，强吸水性',
    un: 'UN 1830', control: 'precursor3'
  },
  {
    cid: 313, name: '盐酸', en: 'Hydrochloric acid', cas: '7647-01-0', formula: 'HCl', mw: 36.46,
    aliases: ['氢氯酸', '氯化氢溶液'],
    ghs: { pictograms: ['GHS05', 'GHS07'], signal: 'Danger', codes: ['H314', 'H335'] },
    appearance: '无色至淡黄色液体，有刺鼻酸味',
    un: 'UN 1789', control: 'precursor3'
  },
  {
    cid: 14798, name: '氢氧化钠', en: 'Sodium hydroxide', cas: '1310-73-2', formula: 'NaOH', mw: 40.00,
    aliases: ['烧碱', '火碱', '苛性钠'],
    ghs: { pictograms: ['GHS05'], signal: 'Danger', codes: ['H314'] },
    appearance: '白色片状或颗粒固体，极易吸潮',
    un: 'UN 1823', control: null
  },
  {
    cid: 6342, name: '乙腈', en: 'Acetonitrile', cas: '75-05-8', formula: 'C2H3N', mw: 41.05,
    aliases: ['甲基氰', '氰基甲烷'],
    ghs: { pictograms: ['GHS02', 'GHS07'], signal: 'Danger', codes: ['H225', 'H302', 'H312', 'H319', 'H332'] },
    appearance: '无色液体，有醚样气味',
    un: 'UN 1648', control: null
  },
  {
    cid: 6212, name: '三氯甲烷', en: 'Chloroform', cas: '67-66-3', formula: 'CHCl3', mw: 119.38,
    aliases: ['氯仿'],
    ghs: { pictograms: ['GHS06', 'GHS08'], signal: 'Danger', codes: ['H302', 'H315', 'H319', 'H331', 'H351', 'H361'] },
    appearance: '无色挥发性液体，有特殊甜味',
    un: 'UN 1888', control: null
  },
  {
    cid: 1140, name: '甲苯', en: 'Toluene', cas: '108-88-3', formula: 'C7H8', mw: 92.14,
    aliases: ['甲基苯', '苯基甲烷'],
    ghs: { pictograms: ['GHS02', 'GHS07', 'GHS08'], signal: 'Danger', codes: ['H225', 'H304', 'H315', 'H336', 'H361', 'H373'] },
    appearance: '无色透明液体，有芳香气味',
    un: 'UN 1294', control: 'precursor3'
  },
  {
    cid: 6344, name: '二氯甲烷', en: 'Dichloromethane', cas: '75-09-2', formula: 'CH2Cl2', mw: 84.93,
    aliases: ['DCM', '亚甲基氯'],
    ghs: { pictograms: ['GHS07', 'GHS08'], signal: 'Warning', codes: ['H315', 'H319', 'H335', 'H336', 'H351', 'H373'] },
    appearance: '无色挥发性液体，有类似醚的气味',
    un: 'UN 1593', control: null
  },
  {
    cid: 14923, name: '氨水', en: 'Ammonia solution', cas: '1336-21-6', formula: 'H5NO', mw: 35.05,
    aliases: ['氢氧化铵', '氨溶液'],
    ghs: { pictograms: ['GHS05', 'GHS07'], signal: 'Danger', codes: ['H314', 'H335', 'H400'] },
    appearance: '无色透明液体，有强烈刺激性氨味',
    un: 'UN 2672', control: null
  },
  {
    cid: 784, name: '过氧化氢', en: 'Hydrogen peroxide', cas: '7722-84-1', formula: 'H2O2', mw: 34.01,
    aliases: ['双氧水'],
    ghs: { pictograms: ['GHS03', 'GHS05', 'GHS07'], signal: 'Danger', codes: ['H271', 'H302', 'H315', 'H318'] },
    appearance: '无色透明液体，微苦味',
    un: 'UN 2014', control: 'explosive'
  },
  {
    cid: 3283, name: '乙醚', en: 'Diethyl ether', cas: '60-29-7', formula: 'C4H10O', mw: 74.12,
    aliases: ['二乙醚', '麻醉乙醚'],
    ghs: { pictograms: ['GHS02', 'GHS07'], signal: 'Danger', codes: ['H224', 'H302', 'H336'] },
    appearance: '无色透明液体，极易挥发，有特殊气味',
    un: 'UN 1155', control: 'precursor2'
  },
  {
    cid: 944, name: '硝酸', en: 'Nitric acid', cas: '7697-37-2', formula: 'HNO3', mw: 63.01,
    aliases: ['浓硝酸', '发烟硝酸'],
    ghs: { pictograms: ['GHS03', 'GHS05'], signal: 'Danger', codes: ['H272', 'H314'] },
    appearance: '无色或淡黄色发烟液体，有刺鼻气味',
    un: 'UN 2031', control: 'explosive'
  }
];

/* 管制类型 */
window.CONTROL_LABELS = {
  precursor1: { text: '易制毒 Ⅰ 类', tone: 'danger' },
  precursor2: { text: '易制毒 Ⅱ 类', tone: 'warn' },
  precursor3: { text: '易制毒 Ⅲ 类', tone: 'warn' },
  explosive:  { text: '易制爆', tone: 'danger' },
  toxic:      { text: '剧毒', tone: 'danger' }
};

/* 工具入口 */
window.TOOLS = [
  { key: 'incompat', name: '禁忌', desc: '存储与官能团禁忌', icon: 'swap',  route: '#/incompat' },
  { key: 'risk',     name: '实验风险', desc: '实验前风险识别', icon: 'shield', route: '#/risk' },
  { key: 'waste',    name: '危废', desc: '危废相容性查询', icon: 'alert',  route: '#/waste' },
  { key: 'gas',      name: '气体', desc: '气体危险性查询', icon: 'wind',   route: '#/gas' },
  { key: 'prep',     name: '配制', desc: '稀释配制计算',   icon: 'calc',   route: '#/prep' },
  { key: 'control',  name: '管制', desc: '管制化学品清单', icon: 'list',   route: '#/control' }
];

/* 热搜词 */
window.HOT_SEARCHES = ['乙醇', '64-17-5', 'C2H6O', '丙酮', '硫酸'];

/* GHS 象形图元数据 */
window.GHS_META = {
  GHS01: { name: '爆炸物',     url: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS01.svg' },
  GHS02: { name: '易燃',       url: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS02.svg' },
  GHS03: { name: '氧化性',     url: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS03.svg' },
  GHS04: { name: '加压气体',   url: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS04.svg' },
  GHS05: { name: '腐蚀性',     url: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS05.svg' },
  GHS06: { name: '急性毒性',   url: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS06.svg' },
  GHS07: { name: '刺激性',     url: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS07.svg' },
  GHS08: { name: '健康危害',   url: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS08.svg' },
  GHS09: { name: '环境危害',   url: 'https://pubchem.ncbi.nlm.nih.gov/images/ghs/GHS09.svg' }
};
