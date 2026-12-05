/* ============================================================
   贝壳研助手 · 工具数据与规则库（一）
   配伍禁忌 / 危废相容 / 缓冲体系 / 配制用常数
   规则依据：GB 15603、GB 18597、GB/T 16163、《危险化学品目录》
   说明：规则为实验室常用品种整理，判定以现行官方名录与本单位 SOP 为准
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
  { name: '氢氟酸', tags: ['acid', 'fluoride'], store: 'PTFE 容器、专用柜；须备葡萄糖酸钙' },
  { name: '高氯酸', tags: ['oxidizer', 'acid', 'perchloric'], store: '专用高氯酸通风柜（水洗式）；严禁与有机物同柜' },
  { name: '磷酸', tags: ['acid'], store: '耐酸容器，远离碱' },
  { name: '乙酸', tags: ['acid', 'organic', 'flammable'], store: '耐酸柜；远离氧化剂与碱' },
  { name: '甲酸', tags: ['acid', 'organic', 'reducer'], store: '耐酸柜；远离氧化剂' },
  { name: '三氟乙酸', tags: ['acid', 'halogenated'], store: '耐酸柜、通风；远离碱与氧化剂' },
  { name: '过氧化氢', tags: ['oxidizer', 'peroxide'], store: '原瓶避光、阴凉；远离有机物、金属粉末' },
  { name: '高锰酸钾', tags: ['oxidizer'], store: '干燥、避光；远离甘油、醇类、有机物' },
  { name: '重铬酸钾', tags: ['oxidizer', 'heavyMetal'], store: '干燥、密闭；远离有机物与酸' },
  { name: '次氯酸钠', tags: ['oxidizer', 'hypochlorite'], store: '阴凉避光；严禁与酸、氨、胺类混放' },
  { name: '过硫酸铵', tags: ['oxidizer'], store: '干燥、低温；远离还原剂' },
  { name: '硝酸铵', tags: ['oxidizer'], store: '干燥、单独柜；受热或密闭可爆轰' },
  { name: '硝酸银', tags: ['oxidizer', 'heavyMetal'], store: '避光、密闭；远离氨、叠氮化物、乙炔' },
  { name: '氢氧化钠', tags: ['base', 'corrosive'], store: '耐碱托盘、干燥；远离酸与铝、锌' },
  { name: '氢氧化钾', tags: ['base', 'corrosive'], store: '耐碱托盘、干燥；远离酸' },
  { name: '氨水', tags: ['base', 'volatile'], store: '通风、密闭；远离酸与次氯酸盐' },
  { name: '三乙胺', tags: ['base', 'amine', 'flammable'], store: '通风、防火柜；远离酸与氧化剂' },
  { name: '乙二胺', tags: ['base', 'amine', 'flammable'], store: '防火柜；远离酸与氧化剂' },
  { name: '吡啶', tags: ['base', 'amine', 'flammable'], store: '防火柜、通风；远离酸与氧化剂' },
  { name: '碳酸钠', tags: ['base'], store: '干燥、密闭；远离酸' },
  { name: '碳酸氢钠', tags: ['base'], store: '干燥、密闭；远离酸' },
  { name: '乙醇', tags: ['flammable', 'organic', 'alcohol'], store: '防爆柜（易燃液体）；远离氧化剂与硝酸' },
  { name: '甲醇', tags: ['flammable', 'organic', 'alcohol', 'toxic'], store: '防爆柜；远离氧化剂' },
  { name: '异丙醇', tags: ['flammable', 'organic', 'alcohol', 'peroxideFormer'], store: '防爆柜；开封后定期检查过氧化物' },
  { name: '正丁醇', tags: ['flammable', 'organic', 'alcohol'], store: '防爆柜；远离氧化剂' },
  { name: '乙二醇', tags: ['organic', 'alcohol', 'toxic'], store: '密闭；远离氧化剂' },
  { name: '甘油', tags: ['organic', 'alcohol'], store: '密闭；严禁与高锰酸钾、强氧化剂接触' },
  { name: '丙酮', tags: ['flammable', 'organic', 'ketone'], store: '防爆柜；远离氧化剂与硝酸' },
  { name: '乙腈', tags: ['flammable', 'organic', 'nitrile'], store: '防爆柜；废液单独收集（含氮）' },
  { name: '甲苯', tags: ['flammable', 'organic', 'aromatic'], store: '防爆柜；远离硝酸与氧化剂' },
  { name: '二甲苯', tags: ['flammable', 'organic', 'aromatic'], store: '防爆柜；远离氧化剂' },
  { name: '苯', tags: ['flammable', 'organic', 'aromatic', 'carcinogen'], store: '防爆柜；确认致癌物，须职业健康监护' },
  { name: '乙醚', tags: ['flammable', 'organic', 'peroxideFormer'], store: '防爆柜、避光；开封 3 个月内检测过氧化物' },
  { name: '四氢呋喃', tags: ['flammable', 'organic', 'peroxideFormer'], store: '防爆柜、避光；定期检测过氧化物' },
  { name: '二氧六环', tags: ['flammable', 'organic', 'peroxideFormer'], store: '防爆柜、避光；定期检测过氧化物' },
  { name: '正己烷', tags: ['flammable', 'organic'], store: '防爆柜；注意静电接地' },
  { name: '乙酸乙酯', tags: ['flammable', 'organic', 'ester'], store: '防爆柜；远离氧化剂与强碱' },
  { name: 'N,N-二甲基甲酰胺', tags: ['organic', 'toxic'], store: '密闭、通风；远离强氧化剂' },
  { name: '二甲基亚砜', tags: ['organic'], store: '密闭、避光；与酰氯、强氧化剂剧烈反应' },
  { name: '二氯甲烷', tags: ['halogenated'], store: '通风、避光；远离碱与碱金属' },
  { name: '三氯甲烷', tags: ['halogenated'], store: '避光、密闭（加乙醇稳定剂）；远离强碱' },
  { name: '四氯化碳', tags: ['halogenated', 'toxic'], store: '避光、密闭；远离碱金属与铝粉' },
  { name: '氯苯', tags: ['halogenated', 'flammable'], store: '防爆柜；远离氧化剂' },
  { name: '金属钠', tags: ['waterReactive', 'alkaliMetal'], store: '煤油液封、专用金属柜；严禁接触水、醇、卤代烃' },
  { name: '金属钾', tags: ['waterReactive', 'alkaliMetal'], store: '煤油液封、专用金属柜；严禁接触水与卤代烃' },
  { name: '金属锂', tags: ['waterReactive', 'alkaliMetal'], store: '石蜡油液封、专用柜；严禁接触水与醇' },
  { name: '氢化钠', tags: ['waterReactive', 'reducer'], store: '干燥器内、惰性气氛；严禁接触水与醇' },
  { name: '硼氢化钠', tags: ['waterReactive', 'reducer'], store: '干燥、密闭；淬灭须缓慢并通风' },
  { name: '五氧化二磷', tags: ['waterReactive', 'corrosive'], store: '干燥器、密闭；远离水与碱' },
  { name: '三氯氧磷', tags: ['waterReactive', 'corrosive'], store: '干燥、密闭；远离水与碱' },
  { name: '乙酰氯', tags: ['waterReactive', 'corrosive', 'acidChloride'], store: '干燥、密闭；远离水与醇' },
  { name: '电石', tags: ['waterReactive'], store: '干燥、密闭；严禁接触水，防乙炔积聚' },
  { name: '氰化钠', tags: ['cyanide', 'toxic'], store: '剧毒品柜、双人双锁；严禁与酸同区' },
  { name: '氰化钾', tags: ['cyanide', 'toxic'], store: '剧毒品柜、双人双锁；严禁与酸同区' },
  { name: '硫化钠', tags: ['sulfide'], store: '密闭防潮；严禁与酸同区' },
  { name: '叠氮化钠', tags: ['azide', 'toxic'], store: '专柜；严禁与酸、重金属盐同区；废液不可排入下水道' },
  { name: '硫代硫酸钠', tags: ['reducer'], store: '干燥、密闭；远离氧化剂' },
  { name: '亚硫酸氢钠', tags: ['reducer'], store: '干燥、密闭；远离氧化剂与酸' },
  { name: '硫酸亚铁', tags: ['reducer', 'heavyMetal'], store: '密闭防潮；远离氧化剂' },
  { name: '硫酸铜', tags: ['heavyMetal'], store: '密闭；废液单独收集' },
  { name: '苯乙烯', tags: ['flammable', 'organic', 'polymerizable'], store: '冷藏、加阻聚剂；远离引发剂与热源' },
  { name: '丙烯酸', tags: ['flammable', 'organic', 'polymerizable', 'corrosive'], store: '冷藏、加阻聚剂；远离引发剂' },
  { name: '丙烯腈', tags: ['flammable', 'organic', 'polymerizable', 'toxic'], store: '防爆柜、通风；剧毒且易自聚' },
  { name: '过氧化苯甲酰', tags: ['oxidizer', 'organicPeroxide'], store: '低温、湿存、避光；严禁研磨与干燥存放' },
  { name: '偶氮二异丁腈', tags: ['initiator'], store: '冷藏；受热分解并放氮，密闭可超压' },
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
  { key: 'heavyMetal', name: '重金属盐' },
  { key: 'polymerizable', name: '可聚合单体' },
  { key: 'initiator', name: '引发剂' }
];

/* 标签对规则：level = ban 严禁同存 / high 必须物理分隔 / caution 需注意 */
window.INCOMPAT_RULES = [
  { a: 'oxidizer', b: 'flammable', level: 'ban', why: '氧化剂与易燃物接触，摩擦、撞击或受热即可引燃，甚至爆炸。', how: '分柜存放：氧化剂柜与易燃液体柜分开，中间不设共用隔板；小量也不得同盘。' },
  { a: 'oxidizer', b: 'organic', level: 'ban', why: '有机物多为还原性物质，与强氧化剂混合可发生剧烈氧化放热。', how: '分柜；氧化剂称量后立即密闭，不得残留在台面。' },
  { a: 'oxidizer', b: 'reducer', level: 'ban', why: '强氧化剂与还原剂直接发生氧化还原反应，放热剧烈。', how: '严禁同区；废液分开收集，不得倒入同一废液桶。' },
  { a: 'oxidizer', b: 'acid', level: 'high', why: '强氧化性酸或氧化剂遇酸可能释放氯气、氮氧化物等有毒气体。', how: '分开存放并保持通风；不得在同一通风橱内同时开盖。' },
  { a: 'oxidizer', b: 'peroxideFormer', level: 'high', why: '醚类生成的过氧化物遇氧化剂可急剧分解，引发爆炸。', how: '醚类单独避光存放；氧化剂远离。' },
  { a: 'oxidizer', b: 'alcohol', level: 'ban', why: '醇类为还原性有机物，与强氧化剂接触可自燃。', how: '分柜；氧化剂不得与任何醇类同柜。' },
  { a: 'oxidizer', b: 'initiator', level: 'ban', why: '引发剂受热或摩擦即分解，遇氧化剂可急剧燃烧。', how: '引发剂冷藏单独存放；氧化剂远离。' },
  { a: 'acid', b: 'base', level: 'high', why: '酸碱中和剧烈放热，易造成喷溅与容器破裂。', how: '分区存放，不得同柜；操作时先小量、慢加、边加边冷。' },
  { a: 'acid', b: 'cyanide', level: 'ban', why: '酸与氰化物立即释放氰化氢（HCN），吸入可迅速致死。', how: '绝对分开；氰化物专柜双锁。任何情况下不得共用通风橱。' },
  { a: 'acid', b: 'sulfide', level: 'ban', why: '酸与硫化物释放硫化氢（H2S），高浓度可致嗅觉麻痹与猝死。', how: '绝对分开；废液分开收集。' },
  { a: 'acid', b: 'hypochlorite', level: 'ban', why: '次氯酸盐遇酸立即释放氯气。', how: '分开；含氯废液与废酸不得混合。' },
  { a: 'acid', b: 'azide', level: 'ban', why: '叠氮化物遇酸生成叠氮酸（HN3），剧毒且易爆。', how: '分开；叠氮废液单独收集，严禁与酸混合。' },
  { a: 'acid', b: 'waterReactive', level: 'ban', why: '遇水反应物遇酸剧烈反应，放热并产生气体，可能冲料。', how: '分开；此类物质在干燥器或惰性气氛下操作。' },
  { a: 'acid', b: 'alkaliMetal', level: 'ban', why: '碱金属遇酸剧烈放氢并燃烧。', how: '绝对分开；碱金属专用金属柜。' },
  { a: 'acid', b: 'fluoride', level: 'high', why: '氟化物遇酸释放氟化氢（HF），腐蚀性与渗透性强。', how: '含氟废液单独收集，不得与酸混合；操作备葡萄糖酸钙。' },
  { a: 'acid', b: 'nitrile', level: 'high', why: '腈类在强酸条件下水解，可释放氰化氢与氨。', how: '分开；含腈废液单独收集，避免与酸接触。' },
  { a: 'base', b: 'halogenated', level: 'high', why: '卤代烃在强碱条件下可发生消除反应，生成二氯卡宾等高活性中间体。', how: '分开存放；卤代废液不得与碱液混合。' },
  { a: 'base', b: 'amine', level: 'caution', why: '胺类本身为碱，与其他碱共存无直接反应，但挥发性胺会腐蚀与污染。', how: '通风、密闭；与酸严格分开。' },
  { a: 'base', b: 'acidChloride', level: 'ban', why: '酰氯遇碱剧烈水解并放热，可冲料喷溅。', how: '绝对分开；酰氯操作须在干燥条件下缓慢滴加。' },
  { a: 'base', b: 'polymerizable', level: 'high', why: '碱性条件可诱发丙烯酸、丙烯腈等单体自聚，放热失控。', how: '分开；单体冷藏并加阻聚剂。' },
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
  { a: 'gas', b: 'oxidizer', level: 'high', why: '可燃气体与助燃气体混合，遇火源可回火或爆炸。', how: '气瓶分开固定，氧气与可燃气体间距 ≥ 5 m 或用不燃隔板。' },
  { a: 'polymerizable', b: 'initiator', level: 'ban', why: '单体与引发剂混合即开始聚合，放热可致冲料甚至爆聚。', how: '绝对分开；单体冷藏加阻聚剂，引发剂单独低温存放。' },
  { a: 'organicPeroxide', b: 'reducer', level: 'ban', why: '有机过氧化物遇还原剂剧烈分解，可燃烧爆炸。', how: '绝对分开；有机过氧化物湿存、低温。' },
  { a: 'initiator', b: 'acid', level: 'high', why: '偶氮类引发剂在酸性或受热条件下加速分解，密闭容器可超压。', how: '分开；引发剂冷藏并留排气间隙。' },
  { a: 'carcinogen', b: 'oxidizer', level: 'high', why: '致癌物多为芳烃或卤代烃，遇氧化剂反应放热并增加暴露风险。', how: '分开；操作在通风橱内并做职业健康监护。' }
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
  { x: '高锰酸钾', y: '甘油', level: 'ban', why: '高锰酸钾与甘油接触可自燃，是经典的自燃演示反应。', how: '绝对分开；残渣不得倒入甘油废液。' },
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
  { x: '浓硫酸', y: '氢氧化钠', level: 'high', why: '中和剧烈放热，可致容器破裂与喷溅。', how: '分区；中和须在耐热容器中缓慢进行。' },
  { x: '氢氟酸', y: '氢氧化钠', level: 'high', why: '中和放热，HF 蒸气逸出风险增加。', how: '分开；中和须在通风橱内并佩戴面屏。' },
  { x: '二甲基亚砜', y: '乙酰氯', level: 'ban', why: 'DMSO 与酰氯剧烈反应，可爆沸冲料。', how: '绝对分开；DMSO 不得作为酰氯反应的溶剂。' },
  { x: '二甲基亚砜', y: '过氧化氢', level: 'high', why: '可生成爆炸性过氧化物加合物。', how: '分开；不得混合存放。' },
  { x: '电石', y: '水', level: 'ban', why: '电石遇水立即放出乙炔，遇火源即爆。', how: '干燥密闭保存；严禁接触水与潮湿空气。' },
  { x: '苯乙烯', y: '过氧化苯甲酰', level: 'ban', why: '单体与引发剂混合即开始聚合，放热可致爆聚。', how: '绝对分开；单体冷藏加阻聚剂。' },
  { x: '丙烯酸', y: '偶氮二异丁腈', level: 'ban', why: '同上，可发生失控聚合。', how: '绝对分开；单体冷藏并加阻聚剂。' },
  { x: '硝酸铵', y: '金属钠', level: 'ban', why: '强氧化剂与活泼金属接触，可发生爆炸性反应。', how: '绝对分开。' },
  { x: '过氧化苯甲酰', y: '三乙胺', level: 'ban', why: '有机过氧化物遇胺类可剧烈分解，是常见爆炸事故组合。', how: '绝对分开；有机过氧化物湿存、低温、单独柜。' }
];

/* 等级元数据 */
window.INCOMPAT_LEVELS = {
  ban:     { text: '严禁同存', tone: 'danger', short: '禁' },
  high:    { text: '必须物理分隔', tone: 'warn', short: '分' },
  caution: { text: '可同区，需分容器', tone: 'safe', short: '慎' },
  none:    { text: '未见明确禁忌', tone: 'safe', short: '—' }
};

/* ------------------------------------------------------------
   二、危废相容（58 类 · 7 组）
   编号 W01–W58 为本库内部编号，便于检索与引用
   ------------------------------------------------------------ */

window.WASTE_GROUPS = [
  /* --- 组 1 酸·碱·腐蚀（W01–W10） --- */
  { id: 'W01', g: 'acidbase', name: '废无机酸（非氧化性）', note: '盐酸、硫酸、磷酸、氢溴酸' },
  { id: 'W02', g: 'acidbase', name: '废氧化性酸', note: '硝酸、发烟硫酸、高氯酸' },
  { id: 'W03', g: 'acidbase', name: '废有机酸', note: '甲酸、乙酸、草酸、三氟乙酸' },
  { id: 'W04', g: 'acidbase', name: '废无机碱', note: '氢氧化钠、氢氧化钾、氨水' },
  { id: 'W05', g: 'acidbase', name: '废有机碱与胺', note: '三乙胺、乙二胺、吡啶' },
  { id: 'W06', g: 'acidbase', name: '废酸洗液与钝化液', note: '硝酸-氢氟酸洗液、铬酸洗液' },
  { id: 'W07', g: 'acidbase', name: '废碱洗液与脱脂液', note: '碱性清洗液、脱脂废液' },
  { id: 'W08', g: 'acidbase', name: '含氟废液', note: '氢氟酸、氟化铵、氟硼酸' },
  { id: 'W09', g: 'acidbase', name: '废蚀刻液', note: '含铜/铁蚀刻废液、显影剥离液' },
  { id: 'W10', g: 'acidbase', name: '强腐蚀性酰卤残液', note: '乙酰氯、三氯氧磷、五氯化磷' },

  /* --- 组 2 氧化·还原·爆炸（W11–W22） --- */
  { id: 'W11', g: 'redox', name: '废强氧化剂', note: '高锰酸钾、重铬酸盐残液' },
  { id: 'W12', g: 'redox', name: '废过氧化物', note: '过氧化氢残液、过氧化钠' },
  { id: 'W13', g: 'redox', name: '废有机过氧化物', note: '过氧化苯甲酰、TBHP' },
  { id: 'W14', g: 'redox', name: '废强还原剂', note: '硼氢化钠、亚硫酸钠、硫代硫酸钠' },
  { id: 'W15', g: 'redox', name: '活泼金属残渣', note: '钠、钾、锂残渣' },
  { id: 'W16', g: 'redox', name: '金属氢化物残渣', note: '氢化钠、氢化钙、氢化铝锂' },
  { id: 'W17', g: 'redox', name: '爆炸性废物', note: '叠氮化物、干燥过氧化物残渣、苦味酸' },
  { id: 'W18', g: 'redox', name: '可聚合单体残液', note: '苯乙烯、丙烯酸、丙烯腈' },
  { id: 'W19', g: 'redox', name: '废硝基化合物', note: '硝基甲烷、二硝基甲苯' },
  { id: 'W20', g: 'redox', name: '易燃固体废物', note: '硫磺、红磷、镁屑' },
  { id: 'W21', g: 'redox', name: '遇水放气废物', note: '电石渣、金属粉末、废干燥剂' },
  { id: 'W22', g: 'redox', name: '废引发剂与发泡剂', note: 'AIBN、偶氮化合物、发泡剂' },

  /* --- 组 3 有机废液（W23–W34） --- */
  { id: 'W23', g: 'organic', name: '卤代有机废液', note: '二氯甲烷、氯仿、四氯化碳、氯苯' },
  { id: 'W24', g: 'organic', name: '非卤代有机废液', note: '烷烃、酯、醚等一般有机溶剂' },
  { id: 'W25', g: 'organic', name: '含芳烃废液', note: '苯、甲苯、二甲苯' },
  { id: 'W26', g: 'organic', name: '醇类废液', note: '甲醇、乙醇、异丙醇、正丁醇' },
  { id: 'W27', g: 'organic', name: '酮酯类废液', note: '丙酮、丁酮、乙酸乙酯' },
  { id: 'W28', g: 'organic', name: '含腈废液', note: '乙腈、丙烯腈' },
  { id: 'W29', g: 'organic', name: '废矿物油', note: '真空泵油、机油、变压器油' },
  { id: 'W30', g: 'organic', name: '废润滑油与液压油', note: '液压油、导热油、齿轮油' },
  { id: 'W31', g: 'organic', name: '废切削液与乳化液', note: '水基切削液、乳化液' },
  { id: 'W32', g: 'organic', name: '含油抹布与吸油棉', note: '沾油吸附材料、油污手套' },
  { id: 'W33', g: 'organic', name: '混合未知有机废液', note: '成分不明的废溶剂' },
  { id: 'W34', g: 'organic', name: '废涂料油墨胶粘剂', note: '油漆、油墨、胶粘剂残液' },

  /* --- 组 4 重金属·无机盐（W35–W43） --- */
  { id: 'W35', g: 'metal', name: '含铬废液', note: '六价铬、三价铬废液' },
  { id: 'W36', g: 'metal', name: '含镍废液', note: '镀镍液、镍盐废液' },
  { id: 'W37', g: 'metal', name: '含铜废液', note: '铜盐、含铜蚀刻废液' },
  { id: 'W38', g: 'metal', name: '含铅废液', note: '铅盐、铅蓄电池电解液' },
  { id: 'W39', g: 'metal', name: '含镉废液', note: '镉盐、镍镉电池浸出液' },
  { id: 'W40', g: 'metal', name: '含银废液', note: '定影液、银盐废液' },
  { id: 'W41', g: 'metal', name: '含汞废物', note: '汞、汞盐、废温度计、废汞灯' },
  { id: 'W42', g: 'metal', name: '含砷废物', note: '砷化物、含砷残渣' },
  { id: 'W43', g: 'metal', name: '废无机盐与干燥剂', note: '废氯化钙、废变色硅胶、废分子筛' },

  /* --- 组 5 剧毒·有害（W44–W50） --- */
  { id: 'W44', g: 'toxic', name: '含氰废液', note: '氰化钾/钠废液、含氰电镀液' },
  { id: 'W45', g: 'toxic', name: '含硫化物废液', note: '硫化钠废液、含硫显影废液' },
  { id: 'W46', g: 'toxic', name: '含酚废液', note: '苯酚、甲酚及其废液' },
  { id: 'W47', g: 'toxic', name: '废农药与有机磷', note: '有机磷农药、废弃杀虫剂' },
  { id: 'W48', g: 'toxic', name: '废药品与过期试剂', note: '过期标准品、废药品、未知样品' },
  { id: 'W49', g: 'toxic', name: '含多环芳烃与 PCB 废物', note: '变压器油、多氯联苯、焦油' },
  { id: 'W50', g: 'toxic', name: '致癌物污染废物', note: '苯、甲醛、丙烯酰胺污染的耗材' },

  /* --- 组 6 固体废物·包装（W51–W55） --- */
  { id: 'W51', g: 'solid', name: '废吸附剂', note: '废硅胶、活性炭、硅藻土、滤纸' },
  { id: 'W52', g: 'solid', name: '空试剂瓶与包装容器', note: '清洗后的玻璃瓶、塑料瓶、铝瓶' },
  { id: 'W53', g: 'solid', name: '废电池', note: '锂电、镍镉、铅酸、纽扣电池' },
  { id: 'W54', g: 'solid', name: '废灯管与含汞灯具', note: '荧光灯管、汞灯、紫外灯' },
  { id: 'W55', g: 'solid', name: '实验室一般污染固废', note: '手套、离心管、移液枪头' },

  /* --- 组 7 特殊管控（W56–W58） --- */
  { id: 'W56', g: 'special', name: '放射性废物', note: '放射性标记物、废源、污染器材' },
  { id: 'W57', g: 'special', name: '生物感染性废物', note: '培养基、菌液、一次性培养皿' },
  { id: 'W58', g: 'special', name: '废气瓶与压力容器', note: '废弃钢瓶、气雾罐、压力容器' }
];

/* 危废分组元数据 */
window.WASTE_GROUPS_META = [
  { key: 'acidbase', name: '酸·碱·腐蚀' },
  { key: 'redox', name: '氧化·还原·爆炸' },
  { key: 'organic', name: '有机废液' },
  { key: 'metal', name: '重金属·无机盐' },
  { key: 'toxic', name: '剧毒·有害' },
  { key: 'solid', name: '固体废物·包装' },
  { key: 'special', name: '特殊管控' }
];

/* 混放禁忌矩阵：a/b 为类别编号，tag 为冲突性质标签 */
window.WASTE_RULES = [
  { a: 'W44', b: 'W01', level: 'ban', tags: ['剧毒', '产气'], why: '含氰废液遇酸立即释放氰化氢，吸入可迅速致死。', how: '分开收集、分开暂存；含氰废液单独贴标，碱性保存（pH > 10）。' },
  { a: 'W44', b: 'W02', level: 'ban', tags: ['剧毒', '产气'], why: '氧化性酸与氰化物反应更剧烈，瞬间释放大量 HCN。', how: '绝对分开；含氰废液桶严禁靠近任何酸。' },
  { a: 'W44', b: 'W03', level: 'ban', tags: ['剧毒', '产气'], why: '有机酸同样可使氰化物释放氰化氢。', how: '分开；含氰废液碱性保存。' },
  { a: 'W44', b: 'W06', level: 'ban', tags: ['剧毒', '产气'], why: '酸洗液含强酸，与含氰废液混合即释放 HCN。', how: '绝对分开。' },
  { a: 'W45', b: 'W01', level: 'ban', tags: ['剧毒', '产气'], why: '含硫废液遇酸释放硫化氢，高浓度可致嗅觉麻痹与猝死。', how: '分开收集；含硫废液碱性保存。' },
  { a: 'W45', b: 'W02', level: 'ban', tags: ['剧毒', '产气'], why: '同上，氧化性酸反应更剧烈。', how: '绝对分开。' },
  { a: 'W42', b: 'W14', level: 'ban', tags: ['剧毒', '产气'], why: '砷化物遇还原剂可生成砷化氢（AsH₃），溶血性剧毒气体。', how: '绝对分开；含砷废液单独收集并标注。' },
  { a: 'W42', b: 'W15', level: 'ban', tags: ['剧毒', '产气'], why: '活泼金属与砷化物在潮湿条件下生成砷化氢。', how: '绝对分开；金属残渣惰性气氛密封。' },
  { a: 'W11', b: 'W23', level: 'ban', tags: ['放热', '爆炸'], why: '废氧化剂与卤代有机废液混合，可剧烈氧化放热甚至爆炸。', how: '分开收集；氧化剂残液须先还原、稀释后再并入相应废液。' },
  { a: 'W11', b: 'W24', level: 'ban', tags: ['放热', '爆炸'], why: '强氧化剂与有机废液混合可自燃或爆炸。', how: '分开收集，不得倒入同一桶。' },
  { a: 'W11', b: 'W25', level: 'ban', tags: ['放热', '爆炸'], why: '芳烃易被氧化，与强氧化剂接触放热剧烈。', how: '分开收集。' },
  { a: 'W11', b: 'W26', level: 'ban', tags: ['放热', '爆炸'], why: '醇类为还原性有机物，与强氧化剂接触可自燃。', how: '分开收集；氧化剂不得与醇类共桶。' },
  { a: 'W11', b: 'W27', level: 'ban', tags: ['放热', '爆炸'], why: '酮酯类与强氧化剂反应剧烈。', how: '分开收集。' },
  { a: 'W11', b: 'W14', level: 'ban', tags: ['放热'], why: '氧化剂与还原剂直接发生氧化还原反应，放热剧烈。', how: '分开收集，不得倒入同一桶。' },
  { a: 'W11', b: 'W29', level: 'ban', tags: ['自燃'], why: '强氧化剂与油类接触可自燃。', how: '分开；氧化剂不得与任何油类共桶。' },
  { a: 'W11', b: 'W30', level: 'ban', tags: ['自燃'], why: '同上，润滑油与氧化剂接触可自燃。', how: '分开收集。' },
  { a: 'W11', b: 'W51', level: 'high', tags: ['自燃'], why: '吸附了有机物的硅胶/活性炭遇氧化剂可自燃。', how: '分开；废吸附剂按有机物污染废物处理。' },
  { a: 'W11', b: 'W20', level: 'ban', tags: ['爆炸'], why: '易燃固体（硫、红磷、镁）与强氧化剂混合，摩擦即爆。', how: '绝对分开；易燃固体单独桶、防静电。' },
  { a: 'W12', b: 'W13', level: 'high', tags: ['放热'], why: '无机过氧化物与有机过氧化物混合，分解温度降低，热失控风险上升。', how: '分开；有机过氧化物湿存、低温、单独柜。' },
  { a: 'W13', b: 'W17', level: 'ban', tags: ['爆炸'], why: '有机过氧化物与爆炸性废物同区，一处起爆即连锁。', how: '绝对分开；爆炸性废物单独登记、单独存放。' },
  { a: 'W13', b: 'W05', level: 'ban', tags: ['爆炸'], why: '有机过氧化物遇胺类可剧烈分解，是常见爆炸事故组合。', how: '绝对分开。' },
  { a: 'W15', b: 'W21', level: 'ban', tags: ['燃烧', '产气'], why: '活泼金属残渣遇水放氢，遇潮湿废物即可引燃。', how: '分开；金属残渣惰性气氛密封，淬灭后确认无残余再合并。' },
  { a: 'W15', b: 'W01', level: 'ban', tags: ['燃烧', '产气'], why: '碱金属遇酸剧烈放氢并燃烧。', how: '绝对分开。' },
  { a: 'W15', b: 'W03', level: 'ban', tags: ['燃烧', '产气'], why: '同上，有机酸同样剧烈反应。', how: '绝对分开。' },
  { a: 'W15', b: 'W26', level: 'ban', tags: ['燃烧', '产气'], why: '碱金属残渣遇醇类放氢燃烧。', how: '分开；淬灭后确认无残余金属再并入有机废液。' },
  { a: 'W15', b: 'W23', level: 'ban', tags: ['爆炸'], why: '碱金属与卤代烃生成高活性中间体，可爆炸。', how: '绝对分开。' },
  { a: 'W16', b: 'W21', level: 'ban', tags: ['燃烧', '产气'], why: '金属氢化物遇水剧烈放氢，可引燃。', how: '分开；惰性气氛下缓慢淬灭。' },
  { a: 'W16', b: 'W01', level: 'ban', tags: ['燃烧', '产气'], why: '金属氢化物遇酸剧烈放氢。', how: '绝对分开。' },
  { a: 'W17', b: 'W19', level: 'high', tags: ['爆炸'], why: '爆炸性废物与硝基化合物同区，敏感度叠加。', how: '分开；分别登记、分别存放。' },
  { a: 'W18', b: 'W22', level: 'ban', tags: ['放热', '爆炸'], why: '可聚合单体与引发剂混合即开始聚合，放热可致爆聚冲料。', how: '绝对分开；单体冷藏加阻聚剂，引发剂单独低温存放。' },
  { a: 'W01', b: 'W04', level: 'high', tags: ['放热', '喷溅'], why: '中和放热，密闭桶内可胀裂喷溅。', how: '分开收集；中和须在敞口耐热容器中缓慢进行。' },
  { a: 'W02', b: 'W04', level: 'ban', tags: ['放热', '喷溅'], why: '氧化性酸与碱中和极剧烈，可沸腾喷溅并产生氮氧化物。', how: '绝对分开；中和须极缓慢并在通风橱内进行。' },
  { a: 'W01', b: 'W41', level: 'high', tags: ['剧毒'], why: '酸性条件下汞溶出并产生汞蒸气。', how: '分开；含汞废物密闭、单独收集。' },
  { a: 'W01', b: 'W40', level: 'ban', tags: ['剧毒', '产气'], why: '定影液含硫代硫酸盐，遇酸释放二氧化硫与硫化氢。', how: '分开收集；废定影液单独回收银。' },
  { a: 'W01', b: 'W28', level: 'high', tags: ['剧毒', '产气'], why: '腈类在酸性条件水解，可释放氰化氢。', how: '分开；含腈废液单独收集。' },
  { a: 'W02', b: 'W34', level: 'ban', tags: ['放热', '燃烧'], why: '氧化性酸与涂料、油墨中的有机物剧烈反应，可自燃。', how: '绝对分开。' },
  { a: 'W08', b: 'W01', level: 'high', tags: ['剧毒'], why: '氟化物遇酸释放氟化氢，渗透性强、可致深层组织坏死。', how: '含氟废液单独收集，不得与任何酸混合；现场备葡萄糖酸钙。' },
  { a: 'W10', b: 'W04', level: 'ban', tags: ['放热', '喷溅'], why: '酰卤遇碱剧烈水解并放热，可冲料喷溅。', how: '绝对分开；酰卤残液须在干燥条件下缓慢水解后再处理。' },
  { a: 'W10', b: 'W26', level: 'ban', tags: ['放热', '喷溅'], why: '酰卤与醇剧烈酯化放热，可冲料。', how: '绝对分开。' },
  { a: 'W10', b: 'W21', level: 'ban', tags: ['放热', '产气'], why: '酰卤遇水剧烈水解产生氯化氢，桶内可超压。', how: '分开；酰卤残液须缓慢滴入大量冰水中水解。' },
  { a: 'W35', b: 'W14', level: 'high', tags: ['剧毒'], why: '六价铬被还原为三价铬，虽降低毒性但反应放热，且影响后续分类处置。', how: '分开收集；含铬废液单独还原处理后再合并。' },
  { a: 'W35', b: 'W01', level: 'high', tags: ['剧毒'], why: '酸性条件下六价铬溶出增加，毒性上升。', how: '分开；含铬废液单独收集并标注价态。' },
  { a: 'W38', b: 'W01', level: 'high', tags: ['剧毒'], why: '酸性条件铅溶出增加，处置难度上升。', how: '分开；含铅废液单独收集。' },
  { a: 'W39', b: 'W01', level: 'high', tags: ['剧毒'], why: '酸性条件镉溶出增加，镉为强蓄积性毒物。', how: '分开；含镉废液单独收集。' },
  { a: 'W31', b: 'W01', level: 'high', tags: ['放热'], why: '酸性条件使乳化液破乳，油水分离并释放有机物。', how: '分开；废切削液单独破乳处理。' },
  { a: 'W23', b: 'W24', level: 'caution', tags: ['处置成本'], why: '卤代与非卤代有机废液处置工艺不同，混合后无法按非卤代废液回收，成本显著上升。', how: '分开收集，这是实验室最常被忽略的一条。' },
  { a: 'W41', b: 'W43', level: 'caution', tags: ['处置成本'], why: '含汞废物需单独回收，混入其他无机盐会抬高处置成本并增加蒸气风险。', how: '含汞单独收集，容器密闭并留气相空间。' },
  { a: 'W46', b: 'W11', level: 'high', tags: ['放热'], why: '酚类易被氧化，与氧化剂接触放热。', how: '分开收集。' },
  { a: 'W48', b: 'W11', level: 'high', tags: ['放热'], why: '废药品成分复杂，遇氧化剂可能剧烈反应。', how: '分开；未知样品单独标注。' },
  { a: 'W53', b: 'W01', level: 'high', tags: ['产气', '腐蚀'], why: '废电池破损后电解液与酸接触，释放有害气体并腐蚀容器。', how: '分开；电池按类型分装，正负极绝缘。' },
  { a: 'W58', b: 'W24', level: 'high', tags: ['燃烧'], why: '废气瓶可能残留可燃气体，靠近有机废液增加火灾风险。', how: '气瓶直立固定、室外或专用区；废瓶须确认余压与介质。' },
  { a: 'W56', b: 'W24', level: 'ban', tags: ['管控'], why: '放射性废物必须单独管理，混入化学废物将导致整批按放射性废物处置。', how: '绝对分开；按放射性废物管理规定单独暂存、登记。' },
  { a: 'W56', b: 'W01', level: 'ban', tags: ['管控'], why: '同上。', how: '绝对分开。' },
  { a: 'W57', b: 'W24', level: 'ban', tags: ['管控'], why: '生物废物须先灭活，与化学废液混合会同时触发两类处置要求。', how: '分开；生物废物高压灭菌后按感染性废物处置。' },
  { a: 'W47', b: 'W04', level: 'high', tags: ['剧毒', '产气'], why: '有机磷农药在碱性条件水解，部分品种水解产物毒性更高。', how: '分开；废农药单独收集并标注品种。' },
  { a: 'W22', b: 'W02', level: 'ban', tags: ['爆炸'], why: '引发剂遇强酸加速分解，密闭容器可超压爆裂。', how: '绝对分开；引发剂冷藏并留排气间隙。' },
  { a: 'W52', b: 'W44', level: 'caution', tags: ['交叉污染'], why: '盛装过氰化物的空瓶清洗水仍含氰，混入一般空瓶会造成交叉污染。', how: '含氰容器单独清洗，清洗水并入含氰废液。' },
  { a: 'W06', b: 'W20', level: 'ban', tags: ['放热', '爆炸'], why: '酸洗液（含硝酸、铬酸）具强氧化性，与硫磺、红磷、镁屑等还原性易燃固体接触，摩擦或受热即引燃甚至爆炸。', how: '绝对分开；易燃固体单独桶、防静电，不得与任何酸洗液同区。' },
  { a: 'W02', b: 'W20', level: 'ban', tags: ['放热', '爆炸'], why: '氧化性酸与易燃固体混合，可自燃或爆燃。', how: '绝对分开。' },
  { a: 'W06', b: 'W11', level: 'high', tags: ['放热'], why: '酸洗液常含强氧化组分，与废氧化剂混合后氧化能力叠加，处置时易失控。', how: '分开收集；酸洗液须先中和、还原后再合并。' },
  { a: 'W09', b: 'W11', level: 'high', tags: ['放热', '产气'], why: '蚀刻废液含金属离子与酸，与氧化剂混合可剧烈放热并产生气体。', how: '分开收集；含铜蚀刻液单独回收。' },
  { a: 'W25', b: 'W02', level: 'ban', tags: ['放热', '爆炸'], why: '芳烃遇强氧化性酸发生硝化等剧烈反应，放热并可生成爆炸性产物。', how: '绝对分开；芳烃废液不得与任何氧化性酸共桶。' }
];

window.WASTE_LEVELS = {
  ban:     { text: '严禁同区暂存', tone: 'danger' },
  high:    { text: '须分区，独立容器', tone: 'warn' },
  caution: { text: '可分容器同区', tone: 'safe' },
  none:    { text: '相容，仍须分类容器', tone: 'safe' }
};

/* ------------------------------------------------------------
   三、缓冲体系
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

/* ------------------------------------------------------------
   四、配制计算用常数
   ------------------------------------------------------------ */

/* 常用浓试剂：用于稀释计算的快选（浓度与密度取常见市售规格） */
window.CONCENTRATED_REAGENTS = [
  { name: '浓硫酸', formula: 'H2SO4', pct: 98, M: 98.08, d: 1.84, c: 18.4 },
  { name: '浓盐酸', formula: 'HCl', pct: 37, M: 36.46, d: 1.19, c: 12.1 },
  { name: '浓硝酸', formula: 'HNO3', pct: 68, M: 63.01, d: 1.41, c: 15.4 },
  { name: '磷酸', formula: 'H3PO4', pct: 85, M: 98.00, d: 1.69, c: 14.7 },
  { name: '冰醋酸', formula: 'CH3COOH', pct: 100, M: 60.05, d: 1.05, c: 17.4 },
  { name: '甲酸', formula: 'HCOOH', pct: 88, M: 46.03, d: 1.20, c: 23.0 },
  { name: '高氯酸', formula: 'HClO4', pct: 70, M: 100.46, d: 1.67, c: 11.6 },
  { name: '氢氟酸', formula: 'HF', pct: 48, M: 20.01, d: 1.16, c: 27.8 },
  { name: '浓氨水', formula: 'NH3·H2O', pct: 28, M: 35.05, d: 0.90, c: 14.8 },
  { name: '氢氧化钠溶液', formula: 'NaOH', pct: 50, M: 40.00, d: 1.53, c: 19.4 },
  { name: '三氟乙酸', formula: 'CF3COOH', pct: 99.5, M: 114.02, d: 1.49, c: 13.0 }
];

/* 常见溶质：用于固体配制时按名称/分子式反查摩尔质量 */
window.COMMON_SOLUTES = [
  { name: '氯化钠', formula: 'NaCl', M: 58.44 },
  { name: '氯化钾', formula: 'KCl', M: 74.55 },
  { name: '氢氧化钠', formula: 'NaOH', M: 40.00 },
  { name: '氢氧化钾', formula: 'KOH', M: 56.11 },
  { name: '碳酸钠', formula: 'Na2CO3', M: 105.99 },
  { name: '碳酸氢钠', formula: 'NaHCO3', M: 84.01 },
  { name: '磷酸二氢钠（二水）', formula: 'NaH2PO4·2H2O', M: 156.01 },
  { name: '磷酸氢二钠（十二水）', formula: 'Na2HPO4·12H2O', M: 358.14 },
  { name: '磷酸二氢钾', formula: 'KH2PO4', M: 136.09 },
  { name: '磷酸氢二钾', formula: 'K2HPO4', M: 174.18 },
  { name: 'Tris 碱', formula: 'C4H11NO3', M: 121.14 },
  { name: 'Tris-HCl', formula: 'C4H11NO3·HCl', M: 157.60 },
  { name: 'HEPES 游离酸', formula: 'C8H18N2O4S', M: 238.30 },
  { name: 'HEPES 钠盐', formula: 'C8H17N2NaO4S', M: 260.29 },
  { name: '蔗糖', formula: 'C12H22O11', M: 342.30 },
  { name: '葡萄糖（无水）', formula: 'C6H12O6', M: 180.16 },
  { name: 'EDTA 二钠（二水）', formula: 'C10H14N2Na2O8·2H2O', M: 372.24 },
  { name: '十二烷基硫酸钠', formula: 'SDS / C12H25NaO4S', M: 288.38 },
  { name: '尿素', formula: 'CH4N2O', M: 60.06 },
  { name: '乙酸钠（无水）', formula: 'CH3COONa', M: 82.03 },
  { name: '柠檬酸（无水）', formula: 'C6H8O7', M: 192.12 },
  { name: '柠檬酸三钠（无水）', formula: 'C6H5Na3O7', M: 258.07 },
  { name: '硫酸铜（五水）', formula: 'CuSO4·5H2O', M: 249.69 },
  { name: '硝酸银', formula: 'AgNO3', M: 169.87 },
  { name: '高锰酸钾', formula: 'KMnO4', M: 158.03 },
  { name: '重铬酸钾', formula: 'K2Cr2O7', M: 294.18 },
  { name: '硫酸铵', formula: '(NH4)2SO4', M: 132.14 },
  { name: '氯化钙（无水）', formula: 'CaCl2', M: 110.98 },
  { name: '氯化镁（六水）', formula: 'MgCl2·6H2O', M: 203.30 },
  { name: '硫酸镁（七水）', formula: 'MgSO4·7H2O', M: 246.47 },
  { name: '硼酸', formula: 'H3BO3', M: 61.83 },
  { name: '硼砂（十水）', formula: 'Na2B4O7·10H2O', M: 381.37 },
  { name: '甘氨酸', formula: 'C2H5NO2', M: 75.07 },
  { name: '盐酸胍', formula: 'CH5N3·HCl', M: 95.53 },
  { name: '咪唑', formula: 'C3H4N2', M: 68.08 },
  { name: '二硫苏糖醇', formula: 'DTT / C4H10O2S2', M: 154.25 },
  { name: '丙烯酰胺', formula: 'C3H5NO', M: 71.08 },
  { name: '甲叉双丙烯酰胺', formula: 'C7H10N2O2', M: 154.17 },
  { name: '过硫酸铵', formula: '(NH4)2S2O8', M: 228.20 },
  { name: '溴化乙锭', formula: 'C21H20BrN3', M: 394.31 }
];
