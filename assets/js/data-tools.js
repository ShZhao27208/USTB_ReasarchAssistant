/* ============================================================
   贝壳研助手 · 工具数据与规则库
   配伍禁忌 / 危废相容 / 气体性质 / 管制名录 / 缓冲体系
   规则依据：GB 15603、GB 18597、GB 7144、《危险化学品目录》
   说明：名录与规则为实验室常用品种节选，判定以现行官方名录与本单位 SOP 为准
   ============================================================ */

/* ------------------------------------------------------------
   一、配伍禁忌
   ------------------------------------------------------------ */

/* 物质库：tags 决定规则命中 */
window.INCOMPAT_CHEMS = [
  { name: '硝酸', tags: ['oxidizer', 'acid', 'nitric'], store: '与有机物、还原剂、易燃物严格隔离；避光、通风' },
  { name: '发烟硫酸', tags: ['acid', 'oxidizer', 'dehydrating'], store: '耐酸容器、单独柜；远离有机物与水分' },
  { name: '硫酸', tags: ['acid', 'dehydrating'], store: '耐酸托盘、单独柜；远离碱、有机物与水分；稀释时酸入水' },
  { name: '浓硫酸', tags: ['acid', 'dehydrating'], store: '耐酸托盘、单独柜；远离碱与有机物' },
  { name: '盐酸', tags: ['acid', 'volatile'], store: '通风柜下方、耐酸托盘；远离碱与氰化物' },
  { name: '高氯酸', tags: ['oxidizer', 'acid', 'perchloric'], store: '专用高氯酸通风柜（水洗式）；严禁与有机物同柜' },
  { name: '磷酸', tags: ['acid'], store: '耐酸容器，远离碱' },
  { name: '乙酸', tags: ['acid', 'organic', 'flammable'], store: '耐酸柜；远离氧化剂与碱' },
  { name: '甲酸', tags: ['acid', 'organic', 'reducer'], store: '耐酸柜；远离氧化剂' },
  { name: '过氧化氢', tags: ['oxidizer', 'peroxide'], store: '原瓶避光、阴凉；远离有机物、金属粉末' },
  { name: '高锰酸钾', tags: ['oxidizer'], store: '干燥、避光；远离甘油、醇类、有机物' },
  { name: '重铬酸钾', tags: ['oxidizer', 'heavyMetal'], store: '干燥、密闭；远离有机物与酸' },
  { name: '次氯酸钠', tags: ['oxidizer', 'hypochlorite'], store: '阴凉避光；严禁与酸、氨、胺类混放' },
  { name: '过硫酸铵', tags: ['oxidizer'], store: '干燥、低温；远离还原剂' },
  { name: '氢氧化钠', tags: ['base', 'corrosive'], store: '耐碱托盘、干燥；远离酸与铝、锌' },
  { name: '氢氧化钾', tags: ['base', 'corrosive'], store: '耐碱托盘、干燥；远离酸' },
  { name: '氨水', tags: ['base', 'volatile'], store: '通风、密闭；远离酸与次氯酸盐' },
  { name: '三乙胺', tags: ['base', 'amine', 'flammable'], store: '通风、防火柜；远离酸与氧化剂' },
  { name: '乙二胺', tags: ['base', 'amine', 'flammable'], store: '防火柜；远离酸与氧化剂' },
  { name: '乙醇', tags: ['flammable', 'organic', 'alcohol'], store: '防爆柜（易燃液体）；远离氧化剂与硝酸' },
  { name: '甲醇', tags: ['flammable', 'organic', 'alcohol', 'toxic'], store: '防爆柜；远离氧化剂' },
  { name: '异丙醇', tags: ['flammable', 'organic', 'alcohol', 'peroxideFormer'], store: '防爆柜；开封后定期检查过氧化物' },
  { name: '丙酮', tags: ['flammable', 'organic', 'ketone'], store: '防爆柜；远离氧化剂与硝酸' },
  { name: '乙腈', tags: ['flammable', 'organic'], store: '防爆柜；废液单独收集（含氮）' },
  { name: '甲苯', tags: ['flammable', 'organic', 'aromatic'], store: '防爆柜；远离硝酸与氧化剂' },
  { name: '乙醚', tags: ['flammable', 'organic', 'peroxideFormer'], store: '防爆柜、避光；开封 3 个月内检测过氧化物' },
  { name: '四氢呋喃', tags: ['flammable', 'organic', 'peroxideFormer'], store: '防爆柜、避光；定期检测过氧化物' },
  { name: '正己烷', tags: ['flammable', 'organic'], store: '防爆柜；注意静电接地' },
  { name: '乙酸乙酯', tags: ['flammable', 'organic', 'ester'], store: '防爆柜；远离氧化剂与强碱' },
  { name: '二氯甲烷', tags: ['halogenated'], store: '通风、避光；远离碱与碱金属' },
  { name: '三氯甲烷', tags: ['halogenated'], store: '避光、密闭（加乙醇稳定剂）；远离强碱' },
  { name: '金属钠', tags: ['waterReactive', 'alkaliMetal'], store: '煤油液封、专用金属柜；严禁接触水、醇、卤代烃' },
  { name: '金属钾', tags: ['waterReactive', 'alkaliMetal'], store: '煤油液封、专用金属柜；严禁接触水与卤代烃' },
  { name: '氢化钠', tags: ['waterReactive', 'reducer'], store: '干燥器内、惰性气氛；严禁接触水与醇' },
  { name: '五氧化二磷', tags: ['waterReactive', 'corrosive'], store: '干燥器、密闭；远离水与碱' },
  { name: '三氯氧磷', tags: ['waterReactive', 'corrosive'], store: '干燥、密闭；远离水与碱' },
  { name: '乙酰氯', tags: ['waterReactive', 'corrosive', 'acidChloride'], store: '干燥、密闭；远离水与醇' },
  { name: '氰化钠', tags: ['cyanide', 'toxic'], store: '剧毒品柜、双人双锁；严禁与酸同区' },
  { name: '氰化钾', tags: ['cyanide', 'toxic'], store: '剧毒品柜、双人双锁；严禁与酸同区' },
  { name: '硫化钠', tags: ['sulfide'], store: '密闭防潮；严禁与酸同区' },
  { name: '叠氮化钠', tags: ['azide', 'toxic'], store: '专柜；严禁与酸、重金属盐同区；废液不可排入下水道' },
  { name: '硝酸银', tags: ['oxidizer', 'heavyMetal'], store: '避光、密闭；远离氨、叠氮化物、乙炔' },
  { name: '乙炔', tags: ['flammable', 'gas', 'acetylene'], store: '直立固定、远离铜银汞；与氧气分开' },
  { name: '氧气', tags: ['oxidizer', 'gas'], store: '直立固定；与乙炔、油脂严格分开' },
  { name: '氯气', tags: ['oxidizer', 'toxic', 'gas', 'corrosive'], store: '专用气瓶柜、强制排风；远离氨与还原剂' }
];

/* 类别模式 */
window.INCOMPAT_CATS = [
  { key: 'oxidizer', name: '氧化剂' },
  { key: 'acid', name: '酸' },
  { key: 'base', name: '碱' },
  { key: 'flammable', name: '易燃物' },
  { key: 'organic', name: '有机物' },
  { key: 'reducer', name: '还原剂' },
  { key: 'waterReactive', name: '遇水反应物' },
  { key: 'alkaliMetal', name: '碱金属' },
  { key: 'cyanide', name: '氰化物' },
  { key: 'sulfide', name: '硫化物' },
  { key: 'azide', name: '叠氮化物' },
  { key: 'halogenated', name: '卤代烃' },
  { key: 'peroxideFormer', name: '易生成过氧化物' },
  { key: 'heavyMetal', name: '重金属盐' }
];

/* 标签对规则：level = ban 严禁同存 / high 必须物理分隔 / caution 需注意 */
window.INCOMPAT_RULES = [
  { a: 'oxidizer', b: 'flammable', level: 'ban', why: '氧化剂与易燃物接触，摩擦、撞击或受热即可引燃，甚至爆炸。', how: '分柜存放：氧化剂柜与易燃液体柜分开，中间不设共用隔板；小量也不得同盘。' },
  { a: 'oxidizer', b: 'organic', level: 'ban', why: '有机物多为还原性物质，与强氧化剂混合可发生剧烈氧化放热。', how: '分柜；氧化剂称量后立即密闭，不得残留在台面。' },
  { a: 'oxidizer', b: 'reducer', level: 'ban', why: '强氧化剂与还原剂直接发生氧化还原反应，放热剧烈。', how: '严禁同区；废液分开收集，不得倒入同一废液桶。' },
  { a: 'oxidizer', b: 'acid', level: 'high', why: '强氧化性酸或氧化剂遇酸可能释放氯气、氮氧化物等有毒气体。', how: '分开存放并保持通风；不得在同一通风橱内同时开盖。' },
  { a: 'oxidizer', b: 'peroxideFormer', level: 'high', why: '醚类生成的过氧化物遇氧化剂可急剧分解，引发爆炸。', how: '醚类单独避光存放；氧化剂远离。' },
  { a: 'acid', b: 'base', level: 'high', why: '酸碱中和剧烈放热，易造成喷溅与容器破裂。', how: '分区存放，不得同柜；操作时先小量、慢加、边加边冷。' },
  { a: 'acid', b: 'cyanide', level: 'ban', why: '酸与氰化物立即释放氰化氢（HCN），吸入可迅速致死。', how: '绝对分开；氰化物专柜双锁。任何情况下不得共用通风橱。' },
  { a: 'acid', b: 'sulfide', level: 'ban', why: '酸与硫化物释放硫化氢（H2S），高浓度可致嗅觉麻痹与猝死。', how: '绝对分开；废液分开收集。' },
  { a: 'acid', b: 'hypochlorite', level: 'ban', why: '次氯酸盐遇酸立即释放氯气。', how: '分开；含氯废液与废酸不得混合。' },
  { a: 'acid', b: 'azide', level: 'ban', why: '叠氮化物遇酸生成叠氮酸（HN3），剧毒且易爆。', how: '分开；叠氮废液单独收集，严禁与酸混合。' },
  { a: 'acid', b: 'waterReactive', level: 'ban', why: '遇水反应物遇酸剧烈反应，放热并产生气体，可能冲料。', how: '分开；此类物质在干燥器或惰性气氛下操作。' },
  { a: 'acid', b: 'alkaliMetal', level: 'ban', why: '碱金属遇酸剧烈放氢并燃烧。', how: '绝对分开；碱金属专用金属柜。' },
  { a: 'base', b: 'halogenated', level: 'high', why: '卤代烃在强碱条件下可发生消除反应，生成二氯卡宾等高活性中间体。', how: '分开存放；卤代废液不得与碱液混合。' },
  { a: 'base', b: 'amine', level: 'caution', why: '胺类本身为碱，与其他碱共存无直接反应，但挥发性胺会腐蚀与污染。', how: '通风、密闭；与酸严格分开。' },
  { a: 'waterReactive', b: 'flammable', level: 'high', why: '碱金属遇醇类放出氢气并放热，可引燃。', how: '分开；碱金属不得与任何含羟基溶剂同柜。' },
  { a: 'waterReactive', b: 'alcohol', level: 'ban', why: '碱金属与醇反应剧烈放氢，常引发燃烧。', how: '绝对分开；淬灭碱金属须用异丙醇/叔丁醇缓慢少量。' },
  { a: 'alkaliMetal', b: 'halogenated', level: 'ban', why: '碱金属与卤代烃可生成金属有机中间体，发生爆炸性反应。', how: '绝对分开；钠丝不得用氯仿、二氯甲烷淬灭。' },
  { a: 'amine', b: 'acid', level: 'caution', why: '成盐反应放热，密闭容器内可能胀裂喷溅。', how: '可同区但分容器；缓慢加料并敞口或泄压。' },
  { a: 'amine', b: 'oxidizer', level: 'high', why: '胺类易被氧化，与氧化剂接触可放热甚至自燃。', how: '分开存放。' },
  { a: 'cyanide', b: 'heavyMetal', level: 'caution', why: '生成稳定氰络合物，影响后续破氰处理，且部分络合物毒性更高。', how: '废液分开收集，标注含氰与重金属。' },
  { a: 'azide', b: 'heavyMetal', level: 'ban', why: '生成叠氮化铅、叠氮化银等极敏感爆炸物，轻微摩擦即起爆。', how: '绝对分开；含叠氮废液不得接触重金属盐与下水管道（铜管）。' },
  { a: 'hypochlorite', b: 'amine', level: 'high', why: '次氯酸盐与氨/胺生成氯胺类，具刺激性与毒性。', how: '分开；含氯废液单独收集。' },
  { a: 'hypochlorite', b: 'base', level: 'caution', why: '碱性条件下次氯酸盐稳定性下降，缓慢分解产氧。', how: '避光、阴凉、密闭并留排气间隙。' },
  { a: 'acetylene', b: 'heavyMetal', level: 'ban', why: '乙炔与铜、银、汞生成乙炔化物，干燥后受撞击即爆炸。', how: '乙炔管路与阀门禁用铜及含铜 > 65% 的合金。' },
  { a: 'peroxideFormer', b: 'oxidizer', level: 'high', why: '过氧化物中间体遇氧化剂急剧分解。', how: '醚类避光低温、定期检测；氧化剂远离。' },
  { a: 'gas', b: 'oxidizer', level: 'high', why: '可燃气体与助燃气体混合，遇火源可回火或爆炸。', how: '气瓶分开固定，氧气与可燃气体间距 ≥ 5 m 或用不燃隔板。' }
];

/* 指名物质对（优先级高于标签规则） */
window.INCOMPAT_PAIRS = [
  { x: '硝酸', y: '乙醇', level: 'ban', why: '强氧化性酸与醇接触剧烈氧化，可自燃或爆炸。', how: '绝对分开；硝酸操作台不得残留醇类。' },
  { x: '硝酸', y: '甲醇', level: 'ban', why: '同上，硝酸与甲醇可剧烈反应。', how: '绝对分开。' },
  { x: '硝酸', y: '丙酮', level: 'ban', why: '硝酸与酮类反应剧烈，生成爆炸性产物。', how: '绝对分开。' },
  { x: '硝酸', y: '甲苯', level: 'ban', why: '硝酸与甲苯发生硝化，放热并生成爆炸性硝基化合物。', how: '绝对分开；硝化反应须专门审批与控温。' },
  { x: '硝酸', y: '乙醚', level: 'ban', why: '硝酸与醚类可生成爆炸性产物。', how: '绝对分开。' },
  { x: '硝酸', y: '乙酸', level: 'high', why: '强氧化性酸与有机酸混合放热，可进一步氧化。', how: '分开存放。' },
  { x: '高氯酸', y: '乙醇', level: 'ban', why: '高氯酸与有机物生成高氯酸酯，极敏感易爆。', how: '专用高氯酸通风柜；有机物绝对隔离。' },
  { x: '高氯酸', y: '丙酮', level: 'ban', why: '同上，可生成爆炸性高氯酸酯。', how: '绝对分开。' },
  { x: '高氯酸', y: '甲苯', level: 'ban', why: '同上。', how: '绝对分开。' },
  { x: '过氧化氢', y: '丙酮', level: 'high', why: '可生成爆炸性过氧化物（如三过氧化三丙酮）。', how: '分开；废液不得混合。' },
  { x: '过氧化氢', y: '高锰酸钾', level: 'high', why: '剧烈分解放氧，可冲料。', how: '分开；不得在同一容器内混合。' },
  { x: '高锰酸钾', y: '乙醇', level: 'high', why: '高锰酸钾可引燃醇类，干燥混合时摩擦即着火。', how: '分开；残留物不得直接倒入醇类废液桶。' },
  { x: '金属钠', y: '乙醇', level: 'ban', why: '钠与乙醇剧烈放氢，常引燃。', how: '绝对分开；淬灭须用异丙醇/叔丁醇少量缓慢。' },
  { x: '金属钠', y: '甲醇', level: 'ban', why: '同上，反应更剧烈。', how: '绝对分开。' },
  { x: '金属钠', y: '二氯甲烷', level: 'ban', why: '钠与卤代烃生成高活性中间体，可爆炸。', how: '绝对分开。' },
  { x: '金属钠', y: '三氯甲烷', level: 'ban', why: '同上。', how: '绝对分开。' },
  { x: '三氯甲烷', y: '氢氧化钠', level: 'high', why: '强碱下生成二氯卡宾，具爆炸性且剧毒。', how: '分开；氯仿废液不得与碱液混合。' },
  { x: '次氯酸钠', y: '氨水', level: 'ban', why: '生成氯胺并剧烈放热，可喷溅。', how: '绝对分开。' },
  { x: '次氯酸钠', y: '盐酸', level: 'ban', why: '立即释放氯气。', how: '绝对分开。' },
  { x: '氰化钠', y: '盐酸', level: 'ban', why: '立即释放氰化氢，可迅速致死。', how: '绝对分开；氰化物专柜双锁。' },
  { x: '氰化钠', y: '浓硫酸', level: 'ban', why: '立即释放氰化氢。', how: '绝对分开。' },
  { x: '氰化钾', y: '盐酸', level: 'ban', why: '立即释放氰化氢。', how: '绝对分开。' },
  { x: '硫化钠', y: '盐酸', level: 'ban', why: '释放硫化氢，高浓度可致猝死。', how: '绝对分开。' },
  { x: '硫化钠', y: '浓硫酸', level: 'ban', why: '释放硫化氢。', how: '绝对分开。' },
  { x: '叠氮化钠', y: '盐酸', level: 'ban', why: '生成叠氮酸，剧毒且易爆。', how: '绝对分开。' },
  { x: '叠氮化钠', y: '硝酸银', level: 'ban', why: '生成叠氮化银，极敏感爆炸物。', how: '绝对分开。' },
  { x: '乙炔', y: '硝酸银', level: 'ban', why: '生成乙炔银，干燥后撞击即爆。', how: '乙炔系统禁用银、铜部件。' },
  { x: '三氯氧磷', y: '氢氧化钠', level: 'high', why: '剧烈水解并放热，碱液飞溅。', how: '分开；水解须在通风橱内缓慢滴加。' },
  { x: '乙酰氯', y: '乙醇', level: 'high', why: '剧烈酯化放热，可冲料。', how: '分开；酰氯加料须控温、慢滴。' },
  { x: '甲酸', y: '过氧化氢', level: 'high', why: '生成过氧甲酸，具爆炸性。', how: '分开；不得混合存放。' },
  { x: '浓硫酸', y: '氢氧化钠', level: 'high', why: '中和剧烈放热，可致容器破裂与喷溅。', how: '分区；中和须在耐热容器中缓慢进行。' }
];

/* 等级元数据 */
window.INCOMPAT_LEVELS = {
  ban:     { text: '严禁同存', tone: 'danger', short: '禁' },
  high:    { text: '必须物理分隔', tone: 'warn', short: '分' },
  caution: { text: '可同区，需分容器', tone: 'safe', short: '慎' },
  none:    { text: '未见明确禁忌', tone: 'safe', short: '—' }
};

/* ------------------------------------------------------------
   二、危废相容
   ------------------------------------------------------------ */

window.WASTE_GROUPS = [
  { id: 'halo',        name: '卤代有机废液', tags: ['organic', 'halogenated'], note: '二氯甲烷、氯仿、四氯化碳、氯苯等' },
  { id: 'nonhalo',     name: '非卤代有机废液', tags: ['organic', 'flammable'], note: '醇、酮、酯、烷烃、甲苯、乙腈等' },
  { id: 'acid',        name: '废酸', tags: ['acid'], note: '无机酸、酸洗液、酸化废液' },
  { id: 'base',        name: '废碱', tags: ['base'], note: '氢氧化钠、氢氧化钾、氨水废液' },
  { id: 'oxid',        name: '废氧化剂', tags: ['oxidizer'], note: '高锰酸钾、重铬酸盐、过氧化物残液' },
  { id: 'reducer',     name: '废还原剂', tags: ['reducer'], note: '亚硫酸盐、硫代硫酸盐、硼氢化物残液' },
  { id: 'cyanide',     name: '含氰废液', tags: ['cyanide', 'toxic'], note: '氰化钾/钠废液、含氰电镀液' },
  { id: 'sulfide',     name: '含硫废液', tags: ['sulfide'], note: '硫化钠废液、含硫显影废液' },
  { id: 'heavymetal',  name: '含重金属废液', tags: ['heavyMetal', 'toxic'], note: '含铅、镉、铬、镍、铜废液' },
  { id: 'mercury',     name: '含汞废物', tags: ['mercury', 'toxic'], note: '废温度计、废汞灯、含汞残液' },
  { id: 'phenol',      name: '含酚废液', tags: ['phenol', 'toxic'], note: '苯酚、甲酚及其废液' },
  { id: 'oil',         name: '废矿物油', tags: ['oil', 'flammable'], note: '真空泵油、机油、导热油' },
  { id: 'waterreact',  name: '遇水反应废物', tags: ['waterReactive'], note: '碱金属残渣、氢化钠、金属粉末' },
  { id: 'photochem',   name: '废显影定影液', tags: ['heavyMetal', 'photochem'], note: '含银定影液、显影液' },
  { id: 'battery',     name: '废电池', tags: ['heavyMetal', 'battery'], note: '锂电、镍镉、铅酸、纽扣电池' },
  { id: 'drug',        name: '过期试剂与废药品', tags: ['toxic', 'drug'], note: '过期标准品、废药品、未知样品' },
  { id: 'bottle',      name: '空试剂瓶', tags: ['empty'], note: '清洗后的玻璃瓶、塑料瓶' },
  { id: 'adsorbent',   name: '废吸附剂', tags: ['solid', 'organic'], note: '废硅胶、活性炭、硅藻土、滤纸' },
  { id: 'bio',         name: '生物感染性废物', tags: ['bio'], note: '培养基、菌液、一次性培养皿' },
  { id: 'radio',       name: '放射性废物', tags: ['radio'], note: '放射性标记物、废源、污染器材' },
  { id: 'cylinder',    name: '废气瓶与压力容器', tags: ['pressure'], note: '废弃钢瓶、气雾罐、压力容器' }
];

window.WASTE_RULES = [
  { a: 'cyanide', b: 'acid', level: 'ban', why: '含氰废液遇酸立即释放氰化氢，可致死。', how: '分开收集、分开暂存；含氰废液单独贴标，碱性保存（pH > 10）。' },
  { a: 'sulfide', b: 'acid', level: 'ban', why: '含硫废液遇酸释放硫化氢，高浓度可致猝死。', how: '分开收集；含硫废液碱性保存。' },
  { a: 'oxid', b: 'organic', level: 'ban', why: '废氧化剂与有机废液混合，可自燃或爆炸。', how: '分开收集；氧化剂残液须先还原、稀释后再并入相应废液。' },
  { a: 'oxid', b: 'reducer', level: 'ban', why: '氧化剂与还原剂剧烈反应放热。', how: '分开收集，不得倒入同一桶。' },
  { a: 'oxid', b: 'oil', level: 'ban', why: '强氧化剂与油类接触可自燃。', how: '分开；氧化剂不得与任何油类共桶。' },
  { a: 'oxid', b: 'adsorbent', level: 'high', why: '吸附了有机物的硅胶/活性炭遇氧化剂可自燃。', how: '分开；废吸附剂按有机物污染废物处理。' },
  { a: 'acid', b: 'base', level: 'high', why: '中和放热，密闭桶内可胀裂喷溅。', how: '分开收集；中和须在敞口耐热容器中缓慢进行。' },
  { a: 'acid', b: 'mercury', level: 'high', why: '酸性条件下汞溶出并产生汞蒸气。', how: '分开；含汞废物密闭、单独收集。' },
  { a: 'acid', b: 'photochem', level: 'ban', why: '定影液含硫代硫酸盐，遇酸释放二氧化硫与硫化氢。', how: '分开收集；废定影液单独回收银。' },
  { a: 'acid', b: 'waterreact', level: 'ban', why: '遇水反应废物遇酸剧烈反应，可冲料燃烧。', how: '分开；此类废物惰性气氛下密封暂存。' },
  { a: 'waterreact', b: 'base', level: 'ban', why: '同上，反应放氢。', how: '分开。' },
  { a: 'waterreact', b: 'organic', level: 'ban', why: '碱金属残渣遇醇类放氢燃烧。', how: '分开；淬灭后确认无残余金属再并入有机废液。' },
  { a: 'mercury', b: 'heavymetal', level: 'caution', why: '含汞废物需单独回收，混入其他重金属废液会抬高处置成本并增加蒸气风险。', how: '含汞单独收集，容器密闭并留气相空间。' },
  { a: 'radio', b: 'organic', level: 'ban', why: '放射性废物必须单独管理，混入化学废物将导致整批按放射性废物处置。', how: '绝对分开；按放射性废物管理规定单独暂存、登记。' },
  { a: 'radio', b: 'acid', level: 'ban', why: '同上。', how: '绝对分开。' },
  { a: 'bio', b: 'organic', level: 'ban', why: '生物废物须先灭活，与化学废液混合会同时触发两类处置要求。', how: '分开；生物废物高压灭菌后按感染性废物处置。' },
  { a: 'battery', b: 'acid', level: 'high', why: '废电池破损后电解液与酸接触，释放有害气体并腐蚀容器。', how: '分开；电池按类型分装，正负极绝缘。' },
  { a: 'phenol', b: 'oxid', level: 'high', why: '酚类易被氧化，与氧化剂接触放热。', how: '分开收集。' },
  { a: 'drug', b: 'oxid', level: 'high', why: '废药品成分复杂，遇氧化剂可能剧烈反应。', how: '分开；未知样品单独标注。' },
  { a: 'cylinder', b: 'organic', level: 'high', why: '废气瓶可能残留可燃气体，靠近有机废液增加火灾风险。', how: '气瓶直立固定、室外或专用区；废瓶须确认余压与介质。' },
  { a: 'halo', b: 'nonhalo', level: 'caution', why: '卤代与非卤代有机废液处置工艺不同，混合后无法按非卤代废液回收，成本显著上升。', how: '分开收集，这是实验室最常被忽略的一条。' }
];

window.WASTE_LEVELS = {
  ban:     { text: '严禁同区暂存', tone: 'danger' },
  high:    { text: '须分区，独立容器', tone: 'warn' },
  caution: { text: '可分容器同区', tone: 'safe' },
  none:    { text: '相容，仍须分类容器', tone: 'safe' }
};

/* ------------------------------------------------------------
   三、气体
   ------------------------------------------------------------ */

/* cat: flammable 易燃 / oxidizer 氧化 / inert 惰性 / toxic 有毒 / corrosive 腐蚀 / pyrophoric 自燃 */
window.GASES = [
  { name: '氢气', en: 'Hydrogen', formula: 'H2', cas: '1333-74-0', un: 'UN 1049', mw: 2.02, cats: ['flammable'],
    lfl: 4.0, ufl: 75.0, oel: null, idlh: null, d: 0.07,
    incompat: '氟、氯、氧化剂；与空气混合爆炸范围极宽', store: '直立固定于气瓶柜，远离火源；管路检漏用皂液',
    note: '扩散系数大，易在屋顶积聚；泄漏后向上聚集' },
  { name: '氧气', en: 'Oxygen', formula: 'O2', cas: '7782-44-7', un: 'UN 1072', mw: 32.00, cats: ['oxidizer'],
    lfl: null, ufl: null, oel: null, idlh: null, d: 1.11,
    incompat: '油脂、乙炔、可燃气体、还原剂', store: '与可燃气体间距 ≥ 5 m 或不燃隔板；阀门禁油',
    note: '富氧环境下衣物与毛发极易燃，禁在氧浓度 > 23.5% 环境停留' },
  { name: '氮气', en: 'Nitrogen', formula: 'N2', cas: '7727-37-9', un: 'UN 1066', mw: 28.01, cats: ['inert', 'asphyxiant'],
    lfl: null, ufl: null, oel: null, idlh: null, d: 0.97,
    incompat: '—', store: '直立固定；液氮容器不得密闭',
    note: '窒息性气体，密闭空间作业须测氧；液氮冻伤风险' },
  { name: '氩气', en: 'Argon', formula: 'Ar', cas: '7440-37-1', un: 'UN 1006', mw: 39.95, cats: ['inert', 'asphyxiant'],
    lfl: null, ufl: null, oel: null, idlh: null, d: 1.38,
    incompat: '—', store: '直立固定；注意低处积聚',
    note: '比空气重，泄漏后在地面与地沟积聚' },
  { name: '氦气', en: 'Helium', formula: 'He', cas: '7440-59-7', un: 'UN 1046', mw: 4.00, cats: ['inert', 'asphyxiant'],
    lfl: null, ufl: null, oel: null, idlh: null, d: 0.14,
    incompat: '—', store: '直立固定', note: '用于检漏与低温，注意窒息' },
  { name: '二氧化碳', en: 'Carbon dioxide', formula: 'CO2', cas: '124-38-9', un: 'UN 1013', mw: 44.01, cats: ['inert', 'asphyxiant'],
    lfl: null, ufl: null, oel: 5000, idlh: 40000, d: 1.53,
    incompat: '碱金属、胺类（生成氨基甲酸盐）', store: '阴凉、通风；钢瓶不得靠近热源',
    note: '比空气重，地沟与地窖积聚；干冰升华可致密闭空间超压' },
  { name: '乙炔', en: 'Acetylene', formula: 'C2H2', cas: '74-86-2', un: 'UN 1001', mw: 26.04, cats: ['flammable'],
    lfl: 2.5, ufl: 82.0, oel: null, idlh: null, d: 0.91,
    incompat: '铜、银、汞（生成爆炸性乙炔化物）；氧气、卤素', store: '直立使用，禁卧放；专用乙炔瓶柜，配回火防止器',
    note: '爆炸范围极宽；溶解乙炔瓶内装丙酮/多孔填料，禁倒放' },
  { name: '甲烷', en: 'Methane', formula: 'CH4', cas: '74-82-8', un: 'UN 1971', mw: 16.04, cats: ['flammable'],
    lfl: 5.0, ufl: 15.0, oel: null, idlh: null, d: 0.55,
    incompat: '氧化剂、卤素', store: '气瓶柜、远离火源；检漏',
    note: '天然气主成分，比空气轻，易在顶部积聚' },
  { name: '丙烷', en: 'Propane', formula: 'C3H8', cas: '74-98-6', un: 'UN 1978', mw: 44.10, cats: ['flammable'],
    lfl: 2.1, ufl: 9.5, oel: null, idlh: null, d: 1.52,
    incompat: '氧化剂、卤素', store: '室外或专用瓶库；直立固定', note: '比空气重，泄漏后沉积于地面' },
  { name: '丁烷', en: 'Butane', formula: 'C4H10', cas: '106-97-8', un: 'UN 1011', mw: 58.12, cats: ['flammable'],
    lfl: 1.8, ufl: 8.4, oel: null, idlh: null, d: 2.01,
    incompat: '氧化剂', store: '阴凉通风、远离热源', note: '比空气重，易积聚于低处' },
  { name: '乙烯', en: 'Ethylene', formula: 'C2H4', cas: '74-85-1', un: 'UN 1962', mw: 28.05, cats: ['flammable'],
    lfl: 2.7, ufl: 36.0, oel: null, idlh: null, d: 0.97,
    incompat: '氧化剂、卤素', store: '气瓶柜、防静电', note: '植物激素，微量即可影响植物培养' },
  { name: '丙烯', en: 'Propylene', formula: 'C3H6', cas: '115-07-1', un: 'UN 1077', mw: 42.08, cats: ['flammable'],
    lfl: 2.0, ufl: 11.1, oel: null, idlh: null, d: 1.45,
    incompat: '氧化剂', store: '气瓶柜、防火', note: '比空气重' },
  { name: '一氧化碳', en: 'Carbon monoxide', formula: 'CO', cas: '630-08-0', un: 'UN 1016', mw: 28.01, cats: ['flammable', 'toxic'],
    lfl: 12.5, ufl: 74.0, oel: 17, idlh: 1200, d: 0.97,
    incompat: '氧化剂、金属粉末', store: '专用气瓶柜 + 固定式 CO 报警；严禁明火',
    note: '无色无味，与血红蛋白结合力约为氧的 200 倍；报警器必配' },
  { name: '硫化氢', en: 'Hydrogen sulfide', formula: 'H2S', cas: '7783-06-4', un: 'UN 1053', mw: 34.08, cats: ['flammable', 'toxic', 'corrosive'],
    lfl: 4.0, ufl: 44.0, oel: 7, idlh: 100, d: 1.19,
    incompat: '氧化剂、强酸、金属', store: '专用气瓶柜 + H2S 报警；通风强制排风',
    note: '> 100 ppm 可致嗅觉麻痹，闻不到味反而更危险' },
  { name: '氨', en: 'Ammonia', formula: 'NH3', cas: '7664-41-7', un: 'UN 1005', mw: 17.03, cats: ['flammable', 'toxic', 'corrosive'],
    lfl: 15.0, ufl: 28.0, oel: 28, idlh: 300, d: 0.60,
    incompat: '酸、卤素、次氯酸盐、铜与锌合金', store: '专用瓶柜、强制排风；远离酸',
    note: '比空气轻，易在上部积聚；对眼与呼吸道强刺激' },
  { name: '氯气', en: 'Chlorine', formula: 'Cl2', cas: '7782-50-5', un: 'UN 1017', mw: 70.90, cats: ['oxidizer', 'toxic', 'corrosive'],
    lfl: null, ufl: null, oel: 0.34, idlh: 10, d: 2.49,
    incompat: '氨、氢气、有机物、金属粉末、水（生成次氯酸）', store: '专用气瓶柜 + 氯气报警；强制排风、低位排风',
    note: '比空气重，沿地面扩散；IDLH 仅 10 ppm' },
  { name: '二氧化硫', en: 'Sulfur dioxide', formula: 'SO2', cas: '7446-09-5', un: 'UN 1079', mw: 64.07, cats: ['toxic', 'corrosive'],
    lfl: null, ufl: null, oel: 1.9, idlh: 100, d: 2.26,
    incompat: '氧化剂、碱、金属粉末', store: '专用瓶柜、通风', note: '比空气重；与水生成亚硫酸' },
  { name: '一氧化氮', en: 'Nitric oxide', formula: 'NO', cas: '10102-43-9', un: 'UN 1660', mw: 30.01, cats: ['oxidizer', 'toxic'],
    lfl: null, ufl: null, oel: 25, idlh: 100, d: 1.04,
    incompat: '可燃气体、有机物、卤素', store: '专用瓶柜、通风', note: '遇空气立即生成二氧化氮（红棕色）' },
  { name: '二氧化氮', en: 'Nitrogen dioxide', formula: 'NO2', cas: '10102-44-0', un: 'UN 1067', mw: 46.01, cats: ['oxidizer', 'toxic', 'corrosive'],
    lfl: null, ufl: null, oel: 2.6, idlh: 20, d: 1.59,
    incompat: '可燃物、还原剂、水', store: '专用瓶柜、强制排风', note: '吸入后延迟性肺水肿，症状可迟发 4–12 h' },
  { name: '光气', en: 'Phosgene', formula: 'COCl2', cas: '75-44-5', un: 'UN 1076', mw: 98.92, cats: ['toxic', 'corrosive'],
    lfl: null, ufl: null, oel: 0.1, idlh: 2, d: 3.42,
    incompat: '水、醇、氨、碱', store: '剧毒气体专用柜 + 报警；双人双锁',
    note: 'IDLH 仅 2 ppm；有霉草味，但低浓度不可依赖嗅觉' },
  { name: '磷化氢', en: 'Phosphine', formula: 'PH3', cas: '7803-51-2', un: 'UN 2199', mw: 34.00, cats: ['flammable', 'toxic', 'pyrophoric'],
    lfl: 1.8, ufl: null, oel: 0.3, idlh: 50, d: 1.18,
    incompat: '氧化剂、卤素、铜', store: '剧毒气体专用柜 + 报警；双人双锁',
    note: '可自燃；硅藻土熏蒸剂，实验室多见于磷化物遇酸' },
  { name: '砷化氢', en: 'Arsine', formula: 'AsH3', cas: '7784-42-1', un: 'UN 2188', mw: 77.95, cats: ['flammable', 'toxic'],
    lfl: null, ufl: null, oel: 0.05, idlh: 3, d: 2.69,
    incompat: '氧化剂、卤素', store: '剧毒气体专用柜 + 报警',
    note: '溶血性毒物，IDLH 3 ppm；半导体工艺常见' },
  { name: '氟', en: 'Fluorine', formula: 'F2', cas: '7782-41-4', un: 'UN 1045', mw: 38.00, cats: ['oxidizer', 'toxic', 'corrosive'],
    lfl: null, ufl: null, oel: 0.1, idlh: 10, d: 1.31,
    incompat: '几乎所有有机物、水、金属', store: '专用耐氟气瓶柜、强制排风',
    note: '最强氧化剂之一；与氢、有机物可自燃' },
  { name: '氟化氢', en: 'Hydrogen fluoride', formula: 'HF', cas: '7664-39-3', un: 'UN 1052', mw: 20.01, cats: ['toxic', 'corrosive'],
    lfl: null, ufl: null, oel: 2, idlh: 30, d: 0.69,
    incompat: '玻璃、金属、碱', store: '耐 HF 容器（PTFE）、专用柜',
    note: '渗透性强，皮肤接触可致深层组织坏死与低钙血症；须备葡萄糖酸钙' },
  { name: '氯化氢', en: 'Hydrogen chloride', formula: 'HCl', cas: '7647-01-0', un: 'UN 1050', mw: 36.46, cats: ['toxic', 'corrosive'],
    lfl: null, ufl: null, oel: 5, idlh: 50, d: 1.26,
    incompat: '碱、金属、氰化物、次氯酸盐', store: '耐酸气瓶柜、强制排风',
    note: '遇水生成盐酸雾；与氰化物接触释放 HCN' },
  { name: '一氧化二氮', en: 'Nitrous oxide', formula: 'N2O', cas: '10024-97-2', un: 'UN 1070', mw: 44.01, cats: ['oxidizer', 'asphyxiant'],
    lfl: null, ufl: null, oel: 50, idlh: null, d: 1.53,
    incompat: '油脂、可燃物、金属粉末', store: '气瓶柜、远离油脂',
    note: '笑气，助燃；长期暴露影响维生素 B12' },
  { name: '六氟化硫', en: 'Sulfur hexafluoride', formula: 'SF6', cas: '2551-62-4', un: 'UN 1080', mw: 146.06, cats: ['inert', 'asphyxiant'],
    lfl: null, ufl: null, oel: 1000, idlh: null, d: 5.04,
    incompat: '—', store: '直立固定、通风', note: '强温室气体；比空气重 5 倍，低处积聚' },
  { name: '环氧乙烷', en: 'Ethylene oxide', formula: 'C2H4O', cas: '75-21-8', un: 'UN 1040', mw: 44.05, cats: ['flammable', 'toxic'],
    lfl: 3.0, ufl: 100.0, oel: 1, idlh: 800, d: 1.52,
    incompat: '酸、碱、氧化剂、铜银（催化聚合）', store: '专用柜、防爆、通风',
    note: '灭菌剂，致癌与生殖毒性；爆炸范围极宽' }
];

/* ------------------------------------------------------------
   四、管制化学品（节选）
   ------------------------------------------------------------ */

window.CONTROL_LISTS = [
  {
    key: 'precursor',
    name: '易制毒',
    sub: '《易制毒化学品的分类和品种目录》',
    req: '第一类需购买许可与运输许可；第二、三类需备案。台账逐笔登记，专柜存放，不得转借。',
    items: [
      { name: '1-苯基-2-丙酮', cas: '103-79-7', cls: '第一类', note: '冰毒前体，许可管理' },
      { name: '胡椒醛', cas: '120-57-0', cls: '第一类', note: 'MDMA 前体' },
      { name: '黄樟素', cas: '94-59-7', cls: '第一类', note: 'MDMA 前体' },
      { name: '黄樟油', cas: '8006-80-2', cls: '第一类', note: '混合物，按总量计' },
      { name: '异黄樟素', cas: '120-58-1', cls: '第一类', note: 'MDMA 前体' },
      { name: 'N-乙酰邻氨基苯酸', cas: '89-52-1', cls: '第一类', note: '喹诺酮类前体' },
      { name: '邻氨基苯甲酸', cas: '118-92-3', cls: '第一类', note: '同上' },
      { name: '麻黄素', cas: '299-42-3', cls: '第一类', note: '含麻黄浸膏、浸膏粉' },
      { name: '伪麻黄素', cas: '90-82-4', cls: '第一类', note: '同上' },
      { name: '羟亚胺', cas: '90717-16-1', cls: '第一类', note: '氯胺酮前体' },
      { name: '邻氯苯基环戊酮', cas: '6740-85-8', cls: '第一类', note: '氯胺酮前体' },
      { name: '苯乙酸', cas: '103-82-2', cls: '第二类', note: '备案管理' },
      { name: '醋酸酐', cas: '108-24-7', cls: '第二类', note: '乙酰化试剂，海洛因制备' },
      { name: '三氯甲烷', cas: '67-66-3', cls: '第二类', note: '实验室常用，易被忽略' },
      { name: '乙醚', cas: '60-29-7', cls: '第二类', note: '实验室常用，易被忽略' },
      { name: '哌啶', cas: '110-89-4', cls: '第二类', note: 'PCP 前体' },
      { name: '甲苯', cas: '108-88-3', cls: '第三类', note: '备案管理' },
      { name: '丙酮', cas: '67-64-1', cls: '第三类', note: '备案管理' },
      { name: '甲基乙基酮（丁酮）', cas: '78-93-3', cls: '第三类', note: '备案管理' },
      { name: '高锰酸钾', cas: '7722-64-7', cls: '第三类', note: '备案管理' },
      { name: '硫酸', cas: '7664-93-9', cls: '第三类', note: '备案管理' },
      { name: '盐酸', cas: '7647-01-0', cls: '第三类', note: '备案管理' }
    ]
  },
  {
    key: 'explosive',
    name: '易制爆',
    sub: '《易制爆危险化学品名录》',
    req: '购买须向公安机关备案，销售与购买实行流向登记；专库或专柜存放，双人双锁，出入库台账保存不少于一年。',
    items: [
      { name: '硝酸', cas: '7697-37-2', cls: '硝酸类', note: '含发烟硝酸' },
      { name: '发烟硫酸', cas: '8014-95-7', cls: '硝酸类/强酸', note: '脱水与氧化性' },
      { name: '高氯酸', cas: '7601-90-3', cls: '高氯酸盐类', note: '浓度 > 50% 尤须注意' },
      { name: '过氧化氢', cas: '7722-84-1', cls: '过氧化物类', note: '名录按浓度界定，高浓度需备案' },
      { name: '氯酸钾', cas: '3811-04-9', cls: '氯酸盐类', note: '与硫、磷混合即爆' },
      { name: '氯酸钠', cas: '7775-09-9', cls: '氯酸盐类', note: '同上' },
      { name: '氯酸铵', cas: '10192-29-7', cls: '氯酸盐类', note: '同上' },
      { name: '高氯酸钾', cas: '7778-74-7', cls: '高氯酸盐类', note: '氧化剂' },
      { name: '高氯酸钠', cas: '7601-89-0', cls: '高氯酸盐类', note: '易吸潮' },
      { name: '高氯酸铵', cas: '7790-98-9', cls: '高氯酸盐类', note: '固体推进剂组分' },
      { name: '高锰酸钾', cas: '7722-64-7', cls: '高锰酸盐类', note: '与甘油、醇接触可自燃' },
      { name: '硝酸铵', cas: '6484-52-2', cls: '硝酸盐类', note: '受热分解，密闭空间可爆轰' },
      { name: '硝酸钾', cas: '7757-79-1', cls: '硝酸盐类', note: '黑火药组分' },
      { name: '硝酸钠', cas: '7631-99-4', cls: '硝酸盐类', note: '氧化剂' },
      { name: '硝酸银', cas: '7761-88-8', cls: '硝酸盐类', note: '见光分解，避光保存' },
      { name: '硝基甲烷', cas: '75-52-5', cls: '硝基化合物', note: '爆炸性液体' },
      { name: '硝基乙烷', cas: '79-24-3', cls: '硝基化合物', note: '同上' },
      { name: '硫磺', cas: '7704-34-9', cls: '易燃固体', note: '与氯酸盐、高锰酸盐混合即爆' },
      { name: '镁粉', cas: '7439-95-4', cls: '易燃金属粉末', note: '遇水放氢，燃烧温度极高' },
      { name: '铝粉', cas: '7429-90-5', cls: '易燃金属粉末', note: '粉尘爆炸风险' }
    ]
  },
  {
    key: 'highlytoxic',
    name: '剧毒',
    sub: '《剧毒化学品目录》',
    req: '购买须公安机关审批并取得购买凭证；双人双锁、双人收发、双人使用；台账保存不少于两年；废液单独收集，不得排入下水道。',
    items: [
      { name: '氰化钠', cas: '143-33-9', cls: '氰化物', note: '遇酸释放 HCN' },
      { name: '氰化钾', cas: '151-50-8', cls: '氰化物', note: '同上' },
      { name: '氰化氢', cas: '74-90-8', cls: '氰化物', note: '沸点 26 ℃，极易挥发' },
      { name: '三氧化二砷', cas: '1327-53-3', cls: '砷化物', note: '砒霜' },
      { name: '砷化氢', cas: '7784-42-1', cls: '砷化物', note: '溶血性气体' },
      { name: '氯化汞', cas: '7487-94-7', cls: '汞化合物', note: '升汞，蓄积性毒性' },
      { name: '硫酸二甲酯', cas: '77-78-1', cls: '烷基化剂', note: '强致癌，皮肤渗透' },
      { name: '光气', cas: '75-44-5', cls: '酰卤', note: 'IDLH 2 ppm' },
      { name: '氯化氰', cas: '506-77-4', cls: '氰卤化物', note: '血循与窒息性毒剂' },
      { name: '磷化氢', cas: '7803-51-2', cls: '磷化物', note: '可自燃' },
      { name: '四氧化锇', cas: '20816-12-0', cls: '锇化合物', note: '电镜固定液，蒸气致角膜损伤' }
    ]
  },
  {
    key: 'narcotic',
    name: '精麻',
    sub: '《麻醉药品和精神药品品种目录》',
    req: '须取得麻醉药品/精神药品购用印鉴卡，专柜双锁、专用处方、逐支登记；动物实验使用须伦理与机构审批。',
    items: [
      { name: '吗啡', cas: '57-27-2', cls: '麻醉药品', note: '第一类' },
      { name: '盐酸哌替啶', cas: '50-13-5', cls: '麻醉药品', note: '杜冷丁' },
      { name: '芬太尼', cas: '437-38-7', cls: '麻醉药品', note: '强效，管控严格' },
      { name: '地西泮', cas: '439-14-5', cls: '第二类精神药品', note: '安定' },
      { name: '苯巴比妥', cas: '50-06-6', cls: '第二类精神药品', note: '巴比妥类' },
      { name: '氯胺酮', cas: '6740-88-1', cls: '第一类精神药品', note: 'K 粉，动物麻醉常用' }
    ]
  }
];

/* ------------------------------------------------------------
   五、缓冲体系
   ------------------------------------------------------------ */

/* type: acid = 弱酸 + 共轭碱盐 */
window.BUFFERS = [
  { key: 'acetate', name: '乙酸 / 乙酸钠', pka: 4.76, range: '3.8 – 5.8',
    acid: { name: '乙酸（冰醋酸）', mw: 60.05 }, base: { name: '乙酸钠（无水）', mw: 82.03 },
    note: 'HPLC 流动相常用；pH 受浓度影响小' },
  { key: 'citrate', name: '柠檬酸 / 柠檬酸钠', pka: 4.76, range: '3.0 – 6.2',
    acid: { name: '柠檬酸（无水）', mw: 192.12 }, base: { name: '柠檬酸三钠（无水）', mw: 258.07 },
    note: '有三个 pKa（3.13 / 4.76 / 6.40），此处用 pKa2' },
  { key: 'mes', name: 'MES', pka: 6.10, range: '5.5 – 6.7',
    acid: { name: 'MES 游离酸', mw: 195.20 }, base: { name: 'MES 钠盐', mw: 217.22 },
    note: 'Good 缓冲液，低细胞毒性' },
  { key: 'phosphate', name: '磷酸盐', pka: 7.20, range: '6.2 – 8.2',
    acid: { name: 'NaH₂PO₄·2H₂O', mw: 156.01 }, base: { name: 'Na₂HPO₄·12H₂O', mw: 358.14 },
    note: 'PBS 核心体系；注意二水/十二水合物换算' },
  { key: 'hepes', name: 'HEPES', pka: 7.55, range: '6.8 – 8.2',
    acid: { name: 'HEPES 游离酸', mw: 238.30 }, base: { name: 'HEPES 钠盐', mw: 260.29 },
    note: '细胞培养常用；pKa 温度系数小' },
  { key: 'tris', name: 'Tris', pka: 8.06, range: '7.0 – 9.0',
    acid: { name: 'Tris-HCl', mw: 157.60 }, base: { name: 'Tris 碱', mw: 121.14 },
    note: 'pKa 随温度显著下降（约 −0.028 / ℃），4 ℃ 时约 8.8' },
  { key: 'bicarbonate', name: '碳酸氢盐（pKa1）', pka: 6.35, range: '5.8 – 7.0',
    acid: { name: 'NaHCO₃', mw: 84.01 }, base: { name: 'Na₂CO₃（无水）', mw: 105.99 },
    note: '与 CO₂ 平衡相关，须密闭或 5% CO₂ 培养箱' },
  { key: 'borate', name: '硼酸 / 硼砂', pka: 9.24, range: '8.2 – 10.2',
    acid: { name: '硼酸', mw: 61.83 }, base: { name: '硼砂（十水）', mw: 381.37 },
    note: 'SDS-PAGE 电泳缓冲液相关体系' }
];

/* 常用溶剂密度，用于配制计算 */
window.SOLVENTS = [
  { name: '水', d: 1.000 }, { name: '甲醇', d: 0.792 }, { name: '乙醇', d: 0.789 },
  { name: '丙酮', d: 0.791 }, { name: '乙腈', d: 0.786 }, { name: '二甲基亚砜 DMSO', d: 1.100 },
  { name: 'N,N-二甲基甲酰胺 DMF', d: 0.944 }, { name: '二氯甲烷', d: 1.327 },
  { name: '三氯甲烷', d: 1.489 }, { name: '甲苯', d: 0.867 }, { name: '四氢呋喃', d: 0.889 }
];
