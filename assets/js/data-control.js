/* ============================================================
   贝壳研助手 · 管制化学品名录
   易制毒：2024 年版目录全量 45 条（第一类 19 / 第二类 18 / 第三类 8）
   易制爆：公安部 2017 年版名录全量 74 条（9 大类）
   剧毒 / 精麻 / 危险化学品：按实际收录条数标注，不虚标总量
   用途：实验室合规查询。不提供任何制备、合成或规避监管的信息。
   ============================================================ */

window.CONTROL_LISTS = [

  /* ============================================================
     一、易制毒
     ============================================================ */
  {
    key: 'precursor',
    name: '易制毒',
    sub: '《易制毒化学品的分类和品种目录》（2024 年版）',
    basis: '《易制毒化学品管理条例》（国务院令第 445 号）及历次增列公告',
    req: '分三类管制：第一类为制毒主要原料，管控最严，购买须取得购买许可证并办理运输许可；第二、三类为化学配剂，购买须备案登记。台账逐笔登记，专柜存放，购销双方留存记录备查，不得转借转让。',
    officialTotal: 45,
    groups: [
      { key: 'c1', name: '第一类' },
      { key: 'c2', name: '第二类' },
      { key: 'c3', name: '第三类' }
    ],
    items: [
      /* --- 第一类 19 种 --- */
      { name: '1-苯基-2-丙酮', en: '1-Phenyl-2-propanone', alias: '苄基甲基酮；P2P', cas: '103-79-7', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: '3,4-亚甲基二氧苯基-2-丙酮', en: '3,4-Methylenedioxyphenyl-2-propanone', alias: '胡椒基甲基酮；MDP2P', cas: '4676-39-5', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: '胡椒醛', en: 'Piperonal', alias: '洋茉莉醛；3,4-亚甲二氧基苯甲醛', cas: '120-57-0', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: '黄樟素', en: 'Safrole', alias: '黄樟脑；4-烯丙基-1,2-亚甲二氧基苯', cas: '94-59-7', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: '黄樟油', en: 'Sassafras oil', alias: '黄樟精油', cas: '8006-80-2', cls: 'c1', warn: '混合物按黄樟素总量计，须取得购买许可证' },
      { name: '异黄樟素', en: 'Isosafrole', alias: '4-丙烯基-1,2-亚甲二氧基苯', cas: '120-58-1', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: 'N-乙酰邻氨基苯酸', en: 'N-Acetylanthranilic acid', alias: '2-乙酰氨基苯甲酸', cas: '89-52-1', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: '邻氨基苯甲酸', en: 'Anthranilic acid', alias: '2-氨基苯甲酸', cas: '118-92-3', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: '麦角酸', en: 'Lysergic acid', alias: '—', cas: '82-58-6', cls: 'c1', warn: '药品类易制毒化学品，另须药品监督管理部门审批' },
      { name: '麦角胺', en: 'Ergotamine', alias: '—', cas: '113-15-5', cls: 'c1', warn: '药品类易制毒化学品，另须药品监督管理部门审批' },
      { name: '麦角新碱', en: 'Ergometrine', alias: '—', cas: '60-79-7', cls: 'c1', warn: '药品类易制毒化学品，另须药品监督管理部门审批' },
      { name: '麻黄素类物质', en: 'Ephedrine and its salts', alias: '麻黄素、伪麻黄素、消旋麻黄素、去甲麻黄素、甲基麻黄素、麻黄浸膏及浸膏粉', cas: '299-42-3', cls: 'c1', warn: '药品类易制毒化学品，含原料药及单方制剂；购买须许可并专账登记' },
      { name: '羟亚胺', en: 'Hydroxylimine', alias: '1-羟基环戊基-2-氯苯基酮', cas: '90717-16-1', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: '1-苯基-2-溴-1-丙酮', en: '1-Phenyl-2-bromo-1-propanone', alias: '溴代苯丙酮', cas: '23022-83-5', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: '3-氧-2-苯基丁腈', en: '3-Oxo-2-phenylbutanenitrile', alias: 'α-氰基苯丙酮', cas: '4468-48-8', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: 'N-苯乙基-4-哌啶酮', en: 'N-Phenethyl-4-piperidone', alias: 'NPP', cas: '39742-60-4', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: '4-苯胺基-N-苯乙基哌啶', en: '4-Anilino-N-phenethylpiperidine', alias: 'ANPP', cas: '—', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: 'N-甲基-1-苯基-1-氯-2-丙胺', en: 'N-Methyl-1-phenyl-1-chloro-2-propanamine', alias: '—', cas: '—', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },
      { name: '邻氯苯基环戊酮', en: '2-Chlorophenyl cyclopentyl ketone', alias: '邻氯苯甲酰环戊烷', cas: '6740-85-8', cls: 'c1', warn: '须取得《易制毒化学品购买许可证》，购销双方留存记录备查' },

      /* --- 第二类 18 种 --- */
      { name: '苯乙酸', en: 'Phenylacetic acid', alias: '苯醋酸', cas: '103-82-2', cls: 'c2', warn: '购买须向公安机关备案登记，留存购销记录' },
      { name: '醋酸酐', en: 'Acetic anhydride', alias: '乙酸酐；醋酐', cas: '108-24-7', cls: 'c2', warn: '购买须向公安机关备案登记，留存购销记录' },
      { name: '三氯甲烷', en: 'Chloroform', alias: '氯仿', cas: '67-66-3', cls: 'c2', warn: '实验室常用，易被忽略；购买须备案登记' },
      { name: '乙醚', en: 'Diethyl ether', alias: '二乙醚', cas: '60-29-7', cls: 'c2', warn: '实验室常用，易被忽略；购买须备案登记' },
      { name: '哌啶', en: 'Piperidine', alias: '六氢吡啶', cas: '110-89-4', cls: 'c2', warn: '购买须向公安机关备案登记，留存购销记录' },
      { name: '溴素', en: 'Bromine', alias: '溴', cas: '7726-95-6', cls: 'c2', warn: '购买须向公安机关备案登记，留存购销记录' },
      { name: '1-苯基-1-丙酮', en: '1-Phenyl-1-propanone', alias: '苯丙酮；苯基乙基酮', cas: '93-55-0', cls: 'c2', warn: '购买须向公安机关备案登记，留存购销记录' },
      { name: '3-氧-2-苯基丁酸甲酯', en: 'Methyl 3-oxo-2-phenylbutanoate', alias: 'α-苯乙酰乙酸甲酯', cas: '16648-44-5', cls: 'c2', warn: '购买须向公安机关备案登记，留存购销记录' },
      { name: '3-氧-2-苯基丁酰胺', en: '3-Oxo-2-phenylbutanamide', alias: 'α-苯乙酰乙酰胺', cas: '4433-77-6', cls: 'c2', warn: '购买须向公安机关备案登记，留存购销记录' },
      { name: '2-甲基-3-[3,4-(亚甲二氧基)苯基]缩水甘油酸', en: '2-Methyl-3-[3,4-(methylenedioxy)phenyl]glycidic acid', alias: 'PMK 缩水甘油酸', cas: '2167189-50-4', cls: 'c2', warn: '购买须向公安机关备案登记，留存购销记录' },
      { name: '2-甲基-3-[3,4-(亚甲二氧基)苯基]缩水甘油酸甲酯', en: 'Methyl 2-methyl-3-[3,4-(methylenedioxy)phenyl]glycidate', alias: 'PMK 缩水甘油酸甲酯', cas: '13605-48-6', cls: 'c2', warn: '购买须向公安机关备案登记，留存购销记录' },
      { name: '4-(N-苯基氨基)哌啶', en: '4-(N-Phenylamino)piperidine', alias: '4-苯胺基哌啶', cas: '23056-29-3', cls: 'c2', warn: '2024 年新增列管，购买须备案登记' },
      { name: '1-叔丁氧羰基-4-(N-苯基氨基)哌啶', en: '1-Boc-4-(N-phenylamino)piperidine', alias: '1-boc-4-AP', cas: '125541-22-2', cls: 'c2', warn: '2024 年新增列管，购买须备案登记' },
      { name: 'N-苯基-N-(4-哌啶基)丙酰胺', en: 'N-Phenyl-N-(4-piperidyl)propanamide', alias: '—', cas: '1609-66-1', cls: 'c2', warn: '2024 年新增列管，购买须备案登记' },
      { name: '大麻二酚', en: 'Cannabidiol', alias: 'CBD', cas: '13956-29-1', cls: 'c2', warn: '2024 年新增列管，购买须备案登记' },
      { name: '2-甲基-3-苯基缩水甘油酸及其酯类物质', en: '2-Methyl-3-phenylglycidic acid and its esters', alias: '—', cas: '—', cls: 'c2', warn: '2024 年新增列管，含酯类，购买须备案登记' },
      { name: '3-氧-2-苯基丁酸及其酯类物质', en: '3-Oxo-2-phenylbutanoic acid and its esters', alias: 'α-苯乙酰乙酸及其酯类', cas: '—', cls: 'c2', warn: '2024 年新增列管，含酯类，购买须备案登记' },
      { name: '2-甲基-3-[3,4-(亚甲二氧基)苯基]缩水甘油酸酯类物质', en: '2-Methyl-3-[3,4-(methylenedioxy)phenyl]glycidic acid esters', alias: 'PMK 缩水甘油酸酯类', cas: '—', cls: 'c2', warn: '2024 年新增列管，购买须备案登记' },

      /* --- 第三类 8 种 --- */
      { name: '甲苯', en: 'Toluene', alias: '甲基苯', cas: '108-88-3', cls: 'c3', warn: '购买须备案登记，记录保存不少于规定年限' },
      { name: '丙酮', en: 'Acetone', alias: '二甲基酮', cas: '67-64-1', cls: 'c3', warn: '购买须备案登记，记录保存不少于规定年限' },
      { name: '甲基乙基酮', en: 'Methyl ethyl ketone', alias: '丁酮；MEK', cas: '78-93-3', cls: 'c3', warn: '购买须备案登记，记录保存不少于规定年限' },
      { name: '高锰酸钾', en: 'Potassium permanganate', alias: '灰锰氧', cas: '7722-64-7', cls: 'c3', warn: '购买须备案登记；同时属易制爆化学品' },
      { name: '硫酸', en: 'Sulfuric acid', alias: '—', cas: '7664-93-9', cls: 'c3', warn: '购买须备案登记，记录保存不少于规定年限' },
      { name: '盐酸', en: 'Hydrochloric acid', alias: '氢氯酸', cas: '7647-01-0', cls: 'c3', warn: '购买须备案登记，记录保存不少于规定年限' },
      { name: '苯乙腈', en: 'Benzyl cyanide', alias: '氰化苄；苄基氰', cas: '140-29-4', cls: 'c3', warn: '2021 年新增列管，购买须备案登记' },
      { name: 'γ-丁内酯', en: 'γ-Butyrolactone', alias: 'GBL；1,4-丁内酯', cas: '96-48-0', cls: 'c3', warn: '2021 年新增列管，购买须备案登记' }
    ]
  },

  /* ============================================================
     二、易制爆
     ============================================================ */
  {
    key: 'explosive',
    name: '易制爆',
    sub: '《易制爆危险化学品名录》（公安部 2017 年版，9 大类）',
    basis: '《危险化学品安全管理条例》（国务院令第 591 号）第 23 条',
    req: '购买、运输须向公安机关备案并办理流向登记；专库或专柜存放，双人双锁，出入库台账保存不少于一年；部分品种实行购买数量管控。不得向个人销售。',
    officialTotal: 74,
    groups: [
      { key: 'g1', name: '酸类' },
      { key: 'g2', name: '硝酸盐' },
      { key: 'g3', name: '氯酸盐' },
      { key: 'g4', name: '高氯酸盐' },
      { key: 'g5', name: '重铬酸盐' },
      { key: 'g6', name: '过氧化物' },
      { key: 'g7', name: '易燃还原剂' },
      { key: 'g8', name: '硝基化合物' },
      { key: 'g9', name: '其他' }
    ],
    items: [
      /* 1 酸类 3 */
      { name: '硝酸', en: 'Nitric acid', alias: '—', cas: '7697-37-2', cls: 'g1', hazard: '氧化性液体，类别 3', warn: '购买、运输须向公安机关备案，部分品种限制购买数量', tags: ['五双'] },
      { name: '发烟硝酸', en: 'Fuming nitric acid', alias: '—', cas: '52583-42-3', cls: 'g1', hazard: '氧化性液体，类别 1', warn: '购买、运输须向公安机关备案，部分品种限制购买数量', tags: ['五双'] },
      { name: '高氯酸', en: 'Perchloric acid', alias: '过氯酸', cas: '7601-90-3', cls: 'g1', hazard: '浓度 >72% 类别 1；50–72% 类别 1；≤50% 类别 2', warn: '须专用水洗式通风柜；严禁与有机物同柜', tags: ['五双'] },

      /* 2 硝酸盐类 11 */
      { name: '硝酸钠', en: 'Sodium nitrate', alias: '—', cas: '7631-99-4', cls: 'g2', hazard: '氧化性固体，类别 3', warn: '购买、运输须向公安机关备案，部分品种限制购买数量' },
      { name: '硝酸钾', en: 'Potassium nitrate', alias: '—', cas: '7757-79-1', cls: 'g2', hazard: '氧化性固体，类别 3', warn: '购买、运输须向公安机关备案，部分品种限制购买数量' },
      { name: '硝酸铯', en: 'Cesium nitrate', alias: '—', cas: '7789-18-6', cls: 'g2', hazard: '氧化性固体，类别 3', warn: '购买、运输须向公安机关备案' },
      { name: '硝酸镁', en: 'Magnesium nitrate', alias: '—', cas: '10377-60-3', cls: 'g2', hazard: '氧化性固体，类别 3', warn: '购买、运输须向公安机关备案' },
      { name: '硝酸钙', en: 'Calcium nitrate', alias: '—', cas: '10124-37-5', cls: 'g2', hazard: '氧化性固体，类别 3', warn: '购买、运输须向公安机关备案' },
      { name: '硝酸锶', en: 'Strontium nitrate', alias: '—', cas: '10042-76-9', cls: 'g2', hazard: '氧化性固体，类别 3', warn: '购买、运输须向公安机关备案' },
      { name: '硝酸钡', en: 'Barium nitrate', alias: '—', cas: '10022-31-8', cls: 'g2', hazard: '氧化性固体，类别 2', warn: '购买、运输须向公安机关备案；可溶钡盐有毒' },
      { name: '硝酸镍', en: 'Nickel nitrate', alias: '二硝酸镍', cas: '13138-45-9', cls: 'g2', hazard: '氧化性固体，类别 2', warn: '购买、运输须向公安机关备案；致癌性' },
      { name: '硝酸银', en: 'Silver nitrate', alias: '—', cas: '7761-88-8', cls: 'g2', hazard: '氧化性固体，类别 2', warn: '避光保存；废液回收银，不得直排' },
      { name: '硝酸锌', en: 'Zinc nitrate', alias: '—', cas: '7779-88-6', cls: 'g2', hazard: '氧化性固体，类别 2', warn: '购买、运输须向公安机关备案' },
      { name: '硝酸铅', en: 'Lead nitrate', alias: '—', cas: '10099-74-8', cls: 'g2', hazard: '氧化性固体，类别 2', warn: '购买、运输须向公安机关备案；铅为蓄积性毒物' },

      /* 3 氯酸盐类 3 */
      { name: '氯酸钠', en: 'Sodium chlorate', alias: '—', cas: '7775-09-9', cls: 'g3', hazard: '氧化性固体，类别 1', warn: '与硫、磷、有机物混合即爆；须单独柜存放', tags: ['五双'] },
      { name: '氯酸钾', en: 'Potassium chlorate', alias: '—', cas: '3811-04-9', cls: 'g3', hazard: '氧化性固体，类别 1', warn: '与硫、磷、有机物混合即爆；须单独柜存放', tags: ['五双'] },
      { name: '氯酸铵', en: 'Ammonium chlorate', alias: '—', cas: '10192-29-7', cls: 'g3', hazard: '爆炸物，不稳定爆炸物', warn: '极敏感，实验室原则上不得存放', tags: ['五双'] },

      /* 4 高氯酸盐类 4 */
      { name: '高氯酸锂', en: 'Lithium perchlorate', alias: '过氯酸锂', cas: '7791-03-9', cls: 'g4', hazard: '氧化性固体，类别 2', warn: '购买、运输须向公安机关备案' },
      { name: '高氯酸钠', en: 'Sodium perchlorate', alias: '过氯酸钠', cas: '7601-89-0', cls: 'g4', hazard: '氧化性固体，类别 1', warn: '易吸潮；须密闭干燥保存' },
      { name: '高氯酸钾', en: 'Potassium perchlorate', alias: '过氯酸钾', cas: '7778-74-7', cls: 'g4', hazard: '氧化性固体，类别 1', warn: '购买、运输须向公安机关备案' },
      { name: '高氯酸铵', en: 'Ammonium perchlorate', alias: '过氯酸铵', cas: '7790-98-9', cls: 'g4', hazard: '爆炸物 1.1 项；氧化性固体，类别 1', warn: '固体推进剂组分，严格管控', tags: ['五双'] },

      /* 5 重铬酸盐类 4 */
      { name: '重铬酸锂', en: 'Lithium dichromate', alias: '—', cas: '13843-81-7', cls: 'g5', hazard: '氧化性固体，类别 2', warn: '六价铬，致癌；废液须单独收集' },
      { name: '重铬酸钠', en: 'Sodium dichromate', alias: '红矾钠', cas: '10588-01-9', cls: 'g5', hazard: '氧化性固体，类别 2', warn: '六价铬，致癌；废液须单独收集' },
      { name: '重铬酸钾', en: 'Potassium dichromate', alias: '红矾钾', cas: '7778-50-9', cls: 'g5', hazard: '氧化性固体，类别 2', warn: '六价铬，致癌；废液须单独收集' },
      { name: '重铬酸铵', en: 'Ammonium dichromate', alias: '红矾铵', cas: '7789-09-5', cls: 'g5', hazard: '氧化性固体，类别 2', warn: '受热可剧烈分解；六价铬，致癌' },

      /* 6 过氧化物与超氧化物 15 */
      { name: '过氧化氢溶液（含量 >8%）', en: 'Hydrogen peroxide solution', alias: '双氧水', cas: '7722-84-1', cls: 'g6', hazard: '≥60% 类别 1；20–60% 类别 2；8–20% 类别 3', warn: '避光、阴凉、留排气间隙；严禁与有机物、金属粉末同柜' },
      { name: '过氧化锂', en: 'Lithium peroxide', alias: '二氧化锂', cas: '12031-80-0', cls: 'g6', hazard: '氧化性固体，类别 2', warn: '遇水放氧，须干燥密闭' },
      { name: '过氧化钠', en: 'Sodium peroxide', alias: '双氧化钠；二氧化钠', cas: '1313-60-6', cls: 'g6', hazard: '氧化性固体，类别 1', warn: '遇水剧烈反应放氧，严禁接触水与有机物' },
      { name: '过氧化钾', en: 'Potassium peroxide', alias: '二氧化钾', cas: '17014-71-0', cls: 'g6', hazard: '氧化性固体，类别 1', warn: '遇水剧烈反应放氧' },
      { name: '过氧化镁', en: 'Magnesium peroxide', alias: '二氧化镁', cas: '1335-26-8', cls: 'g6', hazard: '氧化性固体，类别 2', warn: '受热分解，远离还原剂' },
      { name: '过氧化钙', en: 'Calcium peroxide', alias: '二氧化钙', cas: '1305-79-9', cls: 'g6', hazard: '氧化性固体，类别 2', warn: '受热分解，远离还原剂' },
      { name: '过氧化锶', en: 'Strontium peroxide', alias: '二氧化锶', cas: '1314-18-7', cls: 'g6', hazard: '氧化性固体，类别 2', warn: '受热分解，远离还原剂' },
      { name: '过氧化钡', en: 'Barium peroxide', alias: '二氧化钡', cas: '1304-29-6', cls: 'g6', hazard: '氧化性固体，类别 2', warn: '受热分解；可溶钡盐有毒' },
      { name: '过氧化锌', en: 'Zinc peroxide', alias: '二氧化锌', cas: '1314-22-3', cls: 'g6', hazard: '氧化性固体，类别 2', warn: '受热分解，远离还原剂' },
      { name: '过氧化脲', en: 'Urea hydrogen peroxide', alias: '过氧化氢尿素；过氧化氢脲', cas: '124-43-6', cls: 'g6', hazard: '氧化性固体，类别 3', warn: '受热分解，远离还原剂' },
      { name: '过乙酸（含量 ≤16%）', en: 'Peracetic acid', alias: '过醋酸；过氧乙酸', cas: '79-21-0', cls: 'g6', hazard: '有机过氧化物 F 型；≤43% 时另属易燃液体类别 3、D 型', warn: '强氧化性与腐蚀性；须冷藏、避光、留排气间隙' },
      { name: '过氧化二异丙苯', en: 'Dicumyl peroxide', alias: '二枯基过氧化物；硫化剂 DCP', cas: '80-43-3', cls: 'g6', hazard: '有机过氧化物，F 型', warn: '受热分解，须低温保存' },
      { name: '过氧化氢苯甲酰', en: 'Peroxybenzoic acid', alias: '过苯甲酸', cas: '93-59-4', cls: 'g6', hazard: '有机过氧化物，C 型', warn: '极不稳定，须低温并现配现用' },
      { name: '超氧化钠', en: 'Sodium superoxide', alias: '—', cas: '12034-12-7', cls: 'g6', hazard: '氧化性固体，类别 1', warn: '遇水剧烈放氧，严禁接触水' },
      { name: '超氧化钾', en: 'Potassium superoxide', alias: '—', cas: '12030-88-5', cls: 'g6', hazard: '氧化性固体，类别 1', warn: '遇水剧烈放氧，严禁接触水' },

      /* 7 易燃物还原剂 16 */
      { name: '锂', en: 'Lithium', alias: '金属锂', cas: '7439-93-2', cls: 'g7', hazard: '遇水放出易燃气体的物质，类别 1', warn: '煤油或石蜡油液封；严禁接触水、醇、卤代烃' },
      { name: '钠', en: 'Sodium', alias: '金属钠', cas: '7440-23-5', cls: 'g7', hazard: '遇水放出易燃气体的物质，类别 1', warn: '煤油液封、专用金属柜；严禁接触水、醇、卤代烃' },
      { name: '钾', en: 'Potassium', alias: '金属钾', cas: '7440-09-7', cls: 'g7', hazard: '遇水放出易燃气体的物质，类别 1', warn: '煤油液封、专用金属柜；严禁接触水与卤代烃' },
      { name: '镁', en: 'Magnesium', alias: '—', cas: '7439-95-4', cls: 'g7', hazard: '粉末：自热类别 1、遇水放气类别 2；丸状带状：易燃固体类别 2', warn: '粉末须惰性气氛保存；燃烧用 D 类灭火剂' },
      { name: '镁铝粉', en: 'Magnesium-aluminium powder', alias: '镁铝合金粉', cas: '—', cls: 'g7', hazard: '遇水放气类别 2；自热类别 1', warn: '粉尘爆炸风险；须防静电、惰性气氛' },
      { name: '铝粉', en: 'Aluminium powder', alias: '—', cas: '7429-90-5', cls: 'g7', hazard: '有涂层：易燃固体类别 1；无涂层：遇水放气类别 2', warn: '粉尘爆炸风险；严禁与氧化剂同区' },
      { name: '硅铝', en: 'Aluminium silicon', alias: '硅铝粉', cas: '57485-31-1', cls: 'g7', hazard: '遇水放出易燃气体的物质，类别 3', warn: '防潮、密闭保存' },
      { name: '硫磺', en: 'Sulfur', alias: '硫', cas: '7704-34-9', cls: 'g7', hazard: '易燃固体，类别 2', warn: '与氯酸盐、高锰酸盐、金属粉末混合即爆' },
      { name: '锌尘', en: 'Zinc dust', alias: '锌粉；锌灰', cas: '7440-66-6', cls: 'g7', hazard: '自热类别 1；遇水放气类别 1', warn: '粉尘爆炸风险；与酸接触放氢' },
      { name: '金属锆', en: 'Zirconium', alias: '锆粉', cas: '7440-67-7', cls: 'g7', hazard: '易燃固体类别 2；锆粉自燃类别 1、遇水放气类别 1', warn: '锆粉极易自燃，须惰性气氛并少量存放' },
      { name: '六亚甲基四胺', en: 'Hexamethylenetetramine', alias: '六甲撑四胺；乌洛托品', cas: '100-97-0', cls: 'g7', hazard: '易燃固体，类别 2', warn: '远离酸与氧化剂' },
      { name: '1,2-乙二胺', en: 'Ethylenediamine', alias: '1,2-二氨基乙烷；乙撑二胺', cas: '107-15-3', cls: 'g7', hazard: '易燃液体，类别 3', warn: '强腐蚀与致敏；通风、远离酸' },
      { name: '一甲胺（无水）', en: 'Methylamine', alias: '氨基甲烷；甲胺', cas: '74-89-5', cls: 'g7', hazard: '易燃气体，类别 1；溶液为易燃液体类别 1', warn: '钢瓶直立固定；强刺激性，须强制排风' },
      { name: '硼氢化锂', en: 'Lithium borohydride', alias: '氢硼化锂', cas: '16949-15-8', cls: 'g7', hazard: '遇水放出易燃气体的物质，类别 1', warn: '干燥密闭；严禁接触水与酸' },
      { name: '硼氢化钠', en: 'Sodium borohydride', alias: '氢硼化钠', cas: '16940-66-2', cls: 'g7', hazard: '遇水放出易燃气体的物质，类别 1', warn: '干燥密闭；淬灭须缓慢并通风' },
      { name: '硼氢化钾', en: 'Potassium borohydride', alias: '氢硼化钾', cas: '13762-51-1', cls: 'g7', hazard: '遇水放出易燃气体的物质，类别 1', warn: '干燥密闭；严禁接触水与酸' },

      /* 8 硝基化合物 11 */
      { name: '硝基甲烷', en: 'Nitromethane', alias: '—', cas: '75-52-5', cls: 'g8', hazard: '易燃液体，类别 3', warn: '爆炸性液体；受冲击或高温可爆轰' },
      { name: '硝基乙烷', en: 'Nitroethane', alias: '—', cas: '79-24-3', cls: 'g8', hazard: '易燃液体，类别 3', warn: '远离火源与氧化剂' },
      { name: '2,4-二硝基甲苯', en: '2,4-Dinitrotoluene', alias: 'DNT', cas: '121-14-2', cls: 'g8', hazard: '有毒，疑似致癌', warn: '爆炸性；须专柜双锁' },
      { name: '2,6-二硝基甲苯', en: '2,6-Dinitrotoluene', alias: '—', cas: '606-20-2', cls: 'g8', hazard: '有毒，疑似致癌', warn: '爆炸性；须专柜双锁' },
      { name: '1,5-二硝基萘', en: '1,5-Dinitronaphthalene', alias: '—', cas: '605-71-0', cls: 'g8', hazard: '易燃固体，类别 1', warn: '爆炸性；须专柜双锁' },
      { name: '1,8-二硝基萘', en: '1,8-Dinitronaphthalene', alias: '—', cas: '602-38-0', cls: 'g8', hazard: '易燃固体，类别 1', warn: '爆炸性；须专柜双锁' },
      { name: '二硝基苯酚（干的或含水 <15%）', en: 'Dinitrophenol (dry or <15% water)', alias: '—', cas: '25550-58-7', cls: 'g8', hazard: '爆炸物，1.1 项', warn: '干燥态极敏感，须湿存' },
      { name: '2,4-二硝基苯酚（含水 ≥15%）', en: '2,4-Dinitrophenol', alias: '1-羟基-2,4-二硝基苯', cas: '51-28-5', cls: 'g8', hazard: '易燃固体，类别 1', warn: '湿存；剧毒，可经皮吸收' },
      { name: '2,5-二硝基苯酚（含水 ≥15%）', en: '2,5-Dinitrophenol', alias: '—', cas: '329-71-5', cls: 'g8', hazard: '易燃固体，类别 1', warn: '湿存；剧毒，可经皮吸收' },
      { name: '2,6-二硝基苯酚（含水 ≥15%）', en: '2,6-Dinitrophenol', alias: '—', cas: '573-56-8', cls: 'g8', hazard: '易燃固体，类别 1', warn: '湿存；剧毒，可经皮吸收' },
      { name: '2,4-二硝基苯酚钠', en: 'Sodium 2,4-dinitrophenolate', alias: '—', cas: '1011-73-0', cls: 'g8', hazard: '爆炸物，1.3 项', warn: '须专柜双锁，避免干燥' },

      /* 9 其他 7 */
      { name: '硝化纤维素', en: 'Nitrocellulose', alias: '硝化棉', cas: '9004-70-0', cls: 'g9', hazard: '干燥或含水 <25%：爆炸物 1.1 项；含氮 ≤12.6%：易燃固体类别 1', warn: '须湿存或含乙醇 ≥25%；严禁干燥存放' },
      { name: '4,6-二硝基-2-氨基苯酚钠', en: 'Sodium 4,6-dinitro-2-aminophenolate', alias: '苦氨酸钠', cas: '831-52-7', cls: 'g9', hazard: '爆炸物，1.3 项', warn: '须专柜双锁' },
      { name: '高锰酸钾', en: 'Potassium permanganate', alias: '过锰酸钾；灰锰氧', cas: '7722-64-7', cls: 'g9', hazard: '氧化性固体，类别 2', warn: '与甘油、醇、有机物接触可自燃；同时属易制毒第三类' },
      { name: '高锰酸钠', en: 'Sodium permanganate', alias: '过锰酸钠', cas: '10101-50-5', cls: 'g9', hazard: '氧化性固体，类别 2', warn: '强氧化性；远离有机物与还原剂' },
      { name: '硝酸胍', en: 'Guanidine nitrate', alias: '硝酸亚氨脲', cas: '506-93-4', cls: 'g9', hazard: '氧化性固体，类别 3', warn: '受热分解，密闭空间可爆轰' },
      { name: '水合肼', en: 'Hydrazine hydrate', alias: '水合联氨', cas: '10217-52-4', cls: 'g9', hazard: '致癌、腐蚀、遇水放热', warn: '通风、密闭；严禁与氧化剂同区' },
      { name: '2,2-双(羟甲基)1,3-丙二醇', en: '2,2-Bis(hydroxymethyl)-1,3-propanediol', alias: '季戊四醇；四羟甲基甲烷', cas: '115-77-5', cls: 'g9', hazard: '易燃固体', warn: '粉尘爆炸风险；远离氧化剂' }
    ]
  },

  /* ============================================================
     三、剧毒化学品（收录节选）
     ============================================================ */
  {
    key: 'highlytoxic',
    name: '剧毒化学品',
    sub: '《剧毒化学品目录》（2015 年版）常见品种',
    basis: '《危险化学品安全管理条例》及《剧毒化学品目录》',
    req: '购买须经公安机关审批并取得剧毒化学品购买凭证；储存、使用执行「双人验收、双人保管、双人发货、双人领用、双把锁」五双制度；台账保存不少于两年；废液单独收集，严禁排入下水道。',
    officialTotal: 148,
    groups: [
      { key: 'cyanide', name: '氰化物' },
      { key: 'arsenic', name: '砷及砷化物' },
      { key: 'mercury', name: '汞及汞化物' },
      { key: 'phosphorus', name: '磷及磷化物' },
      { key: 'pesticide', name: '有机磷与农药' },
      { key: 'alkaloid', name: '生物碱' },
      { key: 'other', name: '其他' }
    ],
    items: [
      { name: '氰化钠', en: 'Sodium cyanide', alias: '山奈钠', cas: '143-33-9', cls: 'cyanide', warn: '凭购买凭证向公安机关备案，执行五双制度', tags: ['五双'] },
      { name: '氰化钾', en: 'Potassium cyanide', alias: '山奈钾', cas: '151-50-8', cls: 'cyanide', warn: '凭购买凭证向公安机关备案，执行五双制度', tags: ['五双'] },
      { name: '氰化氢', en: 'Hydrogen cyanide', alias: '氢氰酸', cas: '74-90-8', cls: 'cyanide', warn: '沸点 26 ℃，极易挥发；须专用柜并配报警', tags: ['五双'] },
      { name: '氰化亚铜', en: 'Cuprous cyanide', alias: '—', cas: '544-92-3', cls: 'cyanide', warn: '遇酸释放 HCN；废液须碱性保存', tags: ['五双'] },
      { name: '氰化银', en: 'Silver cyanide', alias: '—', cas: '506-64-9', cls: 'cyanide', warn: '遇酸释放 HCN；避光保存', tags: ['五双'] },
      { name: '氰化金钾', en: 'Potassium dicyanoaurate', alias: '氰化亚金钾', cas: '13967-50-5', cls: 'cyanide', warn: '电镀常用；遇酸释放 HCN', tags: ['五双'] },
      { name: '氯化氰', en: 'Cyanogen chloride', alias: '—', cas: '506-77-4', cls: 'cyanide', warn: '血循与窒息性毒剂；须专用柜并配报警', tags: ['五双'] },

      { name: '三氧化二砷', en: 'Arsenic trioxide', alias: '砒霜；亚砷酐', cas: '1327-53-3', cls: 'arsenic', warn: '致癌；须专柜双锁，废弃按含砷废物处置', tags: ['五双'] },
      { name: '亚砷酸钠', en: 'Sodium arsenite', alias: '—', cas: '7784-46-5', cls: 'arsenic', warn: '可经皮吸收；废液单独收集', tags: ['五双'] },
      { name: '砷酸', en: 'Arsenic acid', alias: '—', cas: '7778-39-4', cls: 'arsenic', warn: '致癌；须专柜双锁', tags: ['五双'] },
      { name: '砷化氢', en: 'Arsine', alias: '三氢化砷', cas: '7784-42-1', cls: 'arsenic', warn: '溶血性气体，IDLH 仅 3 ppm；须配固定式报警', tags: ['五双'] },
      { name: '五氧化二砷', en: 'Arsenic pentoxide', alias: '砷酐', cas: '1303-28-2', cls: 'arsenic', warn: '致癌；须专柜双锁', tags: ['五双'] },

      { name: '氯化汞', en: 'Mercuric chloride', alias: '升汞', cas: '7487-94-7', cls: 'mercury', warn: '蓄积性毒性；废液单独收集，禁止直排', tags: ['五双'] },
      { name: '氧化汞', en: 'Mercury(II) oxide', alias: '红降汞', cas: '21908-53-2', cls: 'mercury', warn: '受热分解产生汞蒸气', tags: ['五双'] },
      { name: '硝酸汞', en: 'Mercury(II) nitrate', alias: '—', cas: '10045-94-0', cls: 'mercury', warn: '强氧化性与毒性；避光密闭', tags: ['五双'] },
      { name: '醋酸汞', en: 'Mercury(II) acetate', alias: '乙酸汞', cas: '1600-27-7', cls: 'mercury', warn: '可经皮吸收；须双层手套', tags: ['五双'] },
      { name: '硫酸汞', en: 'Mercury(II) sulfate', alias: '—', cas: '7783-35-9', cls: 'mercury', warn: '蓄积性毒性；废液单独收集', tags: ['五双'] },

      { name: '磷化氢', en: 'Phosphine', alias: '膦', cas: '7803-51-2', cls: 'phosphorus', warn: '可自燃；IDLH 50 ppm；须配固定式报警', tags: ['五双'] },
      { name: '磷化锌', en: 'Zinc phosphide', alias: '—', cas: '1314-84-7', cls: 'phosphorus', warn: '遇酸或水释放磷化氢', tags: ['五双'] },
      { name: '磷化铝', en: 'Aluminium phosphide', alias: '—', cas: '20859-73-8', cls: 'phosphorus', warn: '遇潮释放磷化氢；熏蒸剂，实验室少见', tags: ['五双'] },
      { name: '黄磷', en: 'White phosphorus', alias: '白磷', cas: '7723-14-0', cls: 'phosphorus', warn: '空气中自燃；须水封保存', tags: ['五双'] },

      { name: '对硫磷', en: 'Parathion', alias: '乙基对硫磷；1605', cas: '56-38-2', cls: 'pesticide', warn: '胆碱酯酶抑制剂；经皮吸收迅速', tags: ['五双'] },
      { name: '甲基对硫磷', en: 'Methyl parathion', alias: '甲基 1605', cas: '298-00-0', cls: 'pesticide', warn: '胆碱酯酶抑制剂；须专柜双锁', tags: ['五双'] },
      { name: '内吸磷', en: 'Demeton', alias: '1059', cas: '8065-48-3', cls: 'pesticide', warn: '内吸性剧毒有机磷', tags: ['五双'] },
      { name: '甲拌磷', en: 'Phorate', alias: '3911', cas: '298-02-2', cls: 'pesticide', warn: '内吸性剧毒有机磷', tags: ['五双'] },
      { name: '敌敌畏', en: 'Dichlorvos', alias: 'DDVP', cas: '62-73-7', cls: 'pesticide', warn: '挥发性强，吸入风险高', tags: ['五双'] },
      { name: '久效磷', en: 'Monocrotophos', alias: '—', cas: '6923-22-4', cls: 'pesticide', warn: '剧毒有机磷；须专柜双锁', tags: ['五双'] },
      { name: '磷胺', en: 'Phosphamidon', alias: '—', cas: '13171-21-6', cls: 'pesticide', warn: '剧毒有机磷；须专柜双锁', tags: ['五双'] },
      { name: '百草枯', en: 'Paraquat', alias: '对草快；克芜踪', cas: '1910-42-5', cls: 'pesticide', warn: '无特效解毒剂，肺纤维化致死', tags: ['五双'] },
      { name: '敌草快', en: 'Diquat', alias: '—', cas: '85-00-7', cls: 'pesticide', warn: '剧毒；须专柜双锁', tags: ['五双'] },
      { name: '氟乙酰胺', en: 'Fluoroacetamide', alias: '敌蚜胺', cas: '640-19-7', cls: 'pesticide', warn: '国家明令禁用；如发现须上交处置', tags: ['五双'] },
      { name: '氟乙酸钠', en: 'Sodium fluoroacetate', alias: '1080', cas: '62-74-8', cls: 'pesticide', warn: '国家明令禁用；如发现须上交处置', tags: ['五双'] },
      { name: '毒鼠强', en: 'Tetramine', alias: '四亚甲基二砜四胺', cas: '80-12-6', cls: 'pesticide', warn: '国家明令禁用；如发现须上交处置', tags: ['五双'] },

      { name: '乌头碱', en: 'Aconitine', alias: '—', cas: '302-27-2', cls: 'alkaloid', warn: '极毒生物碱；须专柜双锁', tags: ['五双'] },
      { name: '士的宁', en: 'Strychnine', alias: '马钱子碱', cas: '57-24-9', cls: 'alkaloid', warn: '惊厥性毒物；须专柜双锁', tags: ['五双'] },
      { name: '秋水仙碱', en: 'Colchicine', alias: '—', cas: '64-86-8', cls: 'alkaloid', warn: '细胞毒性；须专柜双锁', tags: ['五双'] },
      { name: '烟碱', en: 'Nicotine', alias: '尼古丁', cas: '54-11-5', cls: 'alkaloid', warn: '可经皮迅速吸收；须双层手套', tags: ['五双'] },
      { name: '毒扁豆碱', en: 'Physostigmine', alias: '依色林', cas: '57-47-6', cls: 'alkaloid', warn: '胆碱酯酶抑制剂；须专柜双锁', tags: ['五双'] },

      { name: '硫酸二甲酯', en: 'Dimethyl sulfate', alias: 'DMS', cas: '77-78-1', cls: 'other', warn: '强致癌，皮肤渗透；须通风橱内操作', tags: ['五双'] },
      { name: '光气', en: 'Phosgene', alias: '碳酰氯', cas: '75-44-5', cls: 'other', warn: 'IDLH 仅 2 ppm；须专用柜并配报警', tags: ['五双'] },
      { name: '氯气', en: 'Chlorine', alias: '—', cas: '7782-50-5', cls: 'other', warn: 'IDLH 10 ppm；须专用气瓶柜与报警', tags: ['五双'] },
      { name: '溴', en: 'Bromine', alias: '溴素', cas: '7726-95-6', cls: 'other', warn: '强腐蚀与挥发性；同时属易制毒第二类', tags: ['五双'] },
      { name: '四氧化锇', en: 'Osmium tetroxide', alias: '锇酸', cas: '20816-12-0', cls: 'other', warn: '蒸气致角膜损伤；须通风橱内操作', tags: ['五双'] },
      { name: '叠氮化钠', en: 'Sodium azide', alias: '—', cas: '26628-22-8', cls: 'other', warn: '与酸生成叠氮酸，与重金属生成敏感爆炸物', tags: ['五双'] },
      { name: '氯化苦', en: 'Chloropicrin', alias: '三氯硝基甲烷', cas: '76-06-2', cls: 'other', warn: '强催泪与肺损伤；须专柜双锁', tags: ['五双'] },
      { name: '丙烯醛', en: 'Acrolein', alias: '烯丙醛', cas: '107-02-8', cls: 'other', warn: '强刺激与肺损伤；须通风橱内操作', tags: ['五双'] },
      { name: '溴甲烷', en: 'Methyl bromide', alias: '甲基溴', cas: '74-83-9', cls: 'other', warn: '神经毒性；臭氧层消耗物质', tags: ['五双'] },
      { name: '碘甲烷', en: 'Iodomethane', alias: '甲基碘', cas: '74-88-4', cls: 'other', warn: '强烷基化剂，致癌；避光密闭', tags: ['五双'] },
      { name: '甲基肼', en: 'Methylhydrazine', alias: '一甲基肼', cas: '60-34-4', cls: 'other', warn: '致癌、易燃、腐蚀；须惰性气氛', tags: ['五双'] },
      { name: '1,1-二甲基肼', en: '1,1-Dimethylhydrazine', alias: '偏二甲基肼；UDMH', cas: '57-14-7', cls: 'other', warn: '致癌、易燃；须惰性气氛', tags: ['五双'] },
      { name: '四乙基铅', en: 'Tetraethyllead', alias: '—', cas: '78-00-2', cls: 'other', warn: '神经毒性，可经皮吸收', tags: ['五双'] },
      { name: '羰基镍', en: 'Nickel carbonyl', alias: '四羰基镍', cas: '13463-39-3', cls: 'other', warn: '吸入性剧毒，可致肺水肿', tags: ['五双'] },
      { name: '硒化氢', en: 'Hydrogen selenide', alias: '—', cas: '7783-07-5', cls: 'other', warn: 'IDLH 1 ppm；须配固定式报警', tags: ['五双'] },
      { name: '锑化氢', en: 'Stibine', alias: '三氢化锑', cas: '7803-52-3', cls: 'other', warn: '溶血性气体；须配固定式报警', tags: ['五双'] },
      { name: '氯甲酸甲酯', en: 'Methyl chloroformate', alias: '—', cas: '79-22-1', cls: 'other', warn: '强催泪与腐蚀；须通风橱内操作', tags: ['五双'] },
      { name: '氯甲酸乙酯', en: 'Ethyl chloroformate', alias: '—', cas: '541-41-3', cls: 'other', warn: '强催泪与腐蚀；须通风橱内操作', tags: ['五双'] },
      { name: '硝酸铊', en: 'Thallium(I) nitrate', alias: '—', cas: '10102-45-1', cls: 'other', warn: '铊盐剧毒，可经皮吸收；须专柜双锁', tags: ['五双'] },
      { name: '硫酸铊', en: 'Thallium(I) sulfate', alias: '—', cas: '7446-18-6', cls: 'other', warn: '铊盐剧毒；须专柜双锁', tags: ['五双'] }
    ]
  },

  /* ============================================================
     四、精麻类（收录节选）
     ============================================================ */
  {
    key: 'narcotic',
    name: '精麻类',
    sub: '《麻醉药品品种目录》《精神药品品种目录》（2025 年版）常见品种',
    basis: '《麻醉药品和精神药品管理条例》（国务院令第 442 号）、《药品管理法》',
    req: '麻醉药品、精神药品的实验研究、生产、经营、使用、储存等活动均受管制；须取得购用印鉴卡或相应资质，专柜双锁、专用账册、专用处方、逐支登记；动物实验须伦理与机构审批。如发现目录品种，须立即停止实验并向药品监管部门报告。',
    officialTotal: 540,
    groups: [
      { key: 'narcotic', name: '麻醉药品' },
      { key: 'psych1', name: '第一类精神药品' },
      { key: 'psych2', name: '第二类精神药品' }
    ],
    items: [
      { name: '吗啡', en: 'Morphine', alias: '—', cas: '57-27-2', cls: 'narcotic', warn: '实验研究须依照《药品管理法》取得批准，未经许可不得擅自开展相关活动', tags: ['精麻'] },
      { name: '可待因', en: 'Codeine', alias: '甲基吗啡', cas: '76-57-3', cls: 'narcotic', warn: '实验研究须取得批准，专柜双锁、逐支登记', tags: ['精麻'] },
      { name: '盐酸哌替啶', en: 'Pethidine hydrochloride', alias: '杜冷丁', cas: '50-13-5', cls: 'narcotic', warn: '实验研究须取得批准，专柜双锁、逐支登记', tags: ['精麻'] },
      { name: '芬太尼', en: 'Fentanyl', alias: '—', cas: '437-38-7', cls: 'narcotic', warn: '强效麻醉药品，管控严格；须双人双锁', tags: ['精麻'] },
      { name: '瑞芬太尼', en: 'Remifentanil', alias: '—', cas: '132875-61-7', cls: 'narcotic', warn: '强效麻醉药品；须双人双锁', tags: ['精麻'] },
      { name: '舒芬太尼', en: 'Sufentanil', alias: '—', cas: '56030-54-7', cls: 'narcotic', warn: '强效麻醉药品；须双人双锁', tags: ['精麻'] },
      { name: '美沙酮', en: 'Methadone', alias: '美散痛', cas: '76-99-3', cls: 'narcotic', warn: '实验研究须取得批准，专柜双锁', tags: ['精麻'] },
      { name: '羟考酮', en: 'Oxycodone', alias: '—', cas: '76-42-6', cls: 'narcotic', warn: '实验研究须取得批准，专柜双锁', tags: ['精麻'] },
      { name: '氢可酮', en: 'Hydrocodone', alias: '—', cas: '125-56-4', cls: 'narcotic', warn: '实验研究须取得批准，专柜双锁', tags: ['精麻'] },
      { name: '丁丙诺啡', en: 'Buprenorphine', alias: '—', cas: '52485-79-7', cls: 'narcotic', warn: '实验研究须取得批准，专柜双锁', tags: ['精麻'] },
      { name: '二氢埃托啡', en: 'Dihydroetorphine', alias: '—', cas: '120786-18-7', cls: 'narcotic', warn: '强效麻醉药品；须双人双锁', tags: ['精麻'] },
      { name: '乙基吗啡', en: 'Ethylmorphine', alias: '狄奥宁', cas: '76-58-4', cls: 'narcotic', warn: '实验研究须取得批准，专柜双锁', tags: ['精麻'] },
      { name: '阿片', en: 'Opium', alias: '鸦片', cas: '8008-60-4', cls: 'narcotic', warn: '严禁持有；实验研究须国家批准', tags: ['精麻'] },
      { name: '罂粟壳', en: 'Poppy shell', alias: '—', cas: '—', cls: 'narcotic', warn: '严禁持有；实验研究须国家批准', tags: ['精麻'] },

      { name: '氯胺酮', en: 'Ketamine', alias: 'K 粉', cas: '6740-88-1', cls: 'psych1', warn: '第一类精神药品；动物麻醉常用，须专项审批', tags: ['精麻'] },
      { name: '哌醋甲酯', en: 'Methylphenidate', alias: '利他林', cas: '113-45-1', cls: 'psych1', warn: '第一类精神药品；须专项审批', tags: ['精麻'] },
      { name: 'γ-羟丁酸', en: 'Gamma-hydroxybutyric acid', alias: 'GHB', cas: '591-81-1', cls: 'psych1', warn: '第一类精神药品；严禁持有', tags: ['精麻'] },
      { name: '三唑仑', en: 'Triazolam', alias: '海乐神', cas: '28911-01-5', cls: 'psych1', warn: '第一类精神药品；须专项审批', tags: ['精麻'] },
      { name: '马吲哚', en: 'Mazindol', alias: '—', cas: '22232-71-9', cls: 'psych1', warn: '第一类精神药品；须专项审批', tags: ['精麻'] },
      { name: '司可巴比妥', en: 'Secobarbital', alias: '速可眠', cas: '76-73-3', cls: 'psych1', warn: '第一类精神药品；须专项审批', tags: ['精麻'] },
      { name: '去氧麻黄碱', en: 'Methamphetamine', alias: '甲基苯丙胺', cas: '537-46-2', cls: 'psych1', warn: '严禁持有；实验研究须国家批准', tags: ['精麻'] },

      { name: '地西泮', en: 'Diazepam', alias: '安定', cas: '439-14-5', cls: 'psych2', warn: '第二类精神药品；须专柜双锁、专用账册', tags: ['精麻'] },
      { name: '氯硝西泮', en: 'Clonazepam', alias: '氯硝安定', cas: '1622-61-3', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '阿普唑仑', en: 'Alprazolam', alias: '佳静安定', cas: '28981-97-7', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '艾司唑仑', en: 'Estazolam', alias: '舒乐安定', cas: '29975-16-4', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '咪达唑仑', en: 'Midazolam', alias: '咪唑安定', cas: '59467-70-8', cls: 'psych2', warn: '第二类精神药品；动物实验常用，须登记', tags: ['精麻'] },
      { name: '苯巴比妥', en: 'Phenobarbital', alias: '鲁米那', cas: '50-06-6', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '异戊巴比妥', en: 'Amobarbital', alias: '阿米妥', cas: '57-43-2', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '唑吡坦', en: 'Zolpidem', alias: '思诺思', cas: '82626-48-0', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '佐匹克隆', en: 'Zopiclone', alias: '—', cas: '43200-80-2', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '曲马多', en: 'Tramadol', alias: '—', cas: '27203-92-5', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '咖啡因', en: 'Caffeine', alias: '—', cas: '58-08-2', cls: 'psych2', warn: '第二类精神药品；试剂级亦须登记', tags: ['精麻'] },
      { name: '安钠咖', en: 'Caffeine and sodium benzoate', alias: '苯甲酸钠咖啡因', cas: '—', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '麦角胺咖啡因', en: 'Ergotamine and caffeine', alias: '—', cas: '—', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '劳拉西泮', en: 'Lorazepam', alias: '罗拉', cas: '846-49-1', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '奥沙西泮', en: 'Oxazepam', alias: '去甲羟基安定', cas: '604-75-1', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] },
      { name: '硝西泮', en: 'Nitrazepam', alias: '硝基安定', cas: '146-22-5', cls: 'psych2', warn: '第二类精神药品；须专柜双锁', tags: ['精麻'] }
    ]
  },

  /* ============================================================
     五、危险化学品（收录节选，仅作快速核对）
     ============================================================ */
  {
    key: 'hazardous',
    name: '危险化学品',
    sub: '《危险化学品目录》（2015 年版，含 2022、2026 年调整）常见实验室品种',
    basis: '《危险化学品目录（2015 版）》及历次调整公告',
    req: '覆盖范围最广的管制名录，按物理/化学危险性分类，储存、使用须符合相应安全规范。本目录条目众多（2828 种），本库仅收录实验室高频品种，输入名称或 CAS 号后在本库范围内核对；判定以现行目录原文为准。',
    officialTotal: 2828,
    lazy: true,
    groups: [
      { key: 'flammable', name: '易燃' },
      { key: 'toxic', name: '有毒' },
      { key: 'corrosive', name: '腐蚀' },
      { key: 'oxidizing', name: '氧化' },
      { key: 'compressed', name: '压缩气体' }
    ],
    items: [
      { name: '乙醇', en: 'Ethanol', alias: '酒精', cas: '64-17-5', cls: 'flammable', warn: '易燃液体；须防爆柜存放，远离火源' },
      { name: '甲醇', en: 'Methanol', alias: '木醇', cas: '67-56-1', cls: 'flammable', warn: '易燃且剧毒，可致失明；须防爆柜' },
      { name: '乙腈', en: 'Acetonitrile', alias: '甲基氰', cas: '75-05-8', cls: 'flammable', warn: '易燃；废液单独收集（含氮）' },
      { name: '乙酸乙酯', en: 'Ethyl acetate', alias: '醋酸乙酯', cas: '141-78-6', cls: 'flammable', warn: '易燃液体；远离氧化剂与强碱' },
      { name: '正己烷', en: 'n-Hexane', alias: '己烷', cas: '110-54-3', cls: 'flammable', warn: '易燃；神经毒性，须注意静电接地' },
      { name: '四氢呋喃', en: 'Tetrahydrofuran', alias: 'THF', cas: '109-99-9', cls: 'flammable', warn: '易燃；易生成过氧化物，须定期检测' },
      { name: '乙醚', en: 'Diethyl ether', alias: '二乙醚', cas: '60-29-7', cls: 'flammable', warn: '极易燃；易生成过氧化物；同时属易制毒第二类' },
      { name: '石油醚', en: 'Petroleum ether', alias: '石油精', cas: '8032-32-4', cls: 'flammable', warn: '极易燃；蒸气比空气重' },
      { name: '二氯甲烷', en: 'Dichloromethane', alias: 'DCM', cas: '75-09-2', cls: 'toxic', warn: '疑似致癌；须通风橱内操作' },
      { name: '三氯甲烷', en: 'Chloroform', alias: '氯仿', cas: '67-66-3', cls: 'toxic', warn: '肝肾毒性；同时属易制毒第二类' },
      { name: '苯', en: 'Benzene', alias: '纯苯', cas: '71-43-2', cls: 'toxic', warn: '确认致癌物；须通风橱内操作并做职业健康监护' },
      { name: '甲苯', en: 'Toluene', alias: '甲基苯', cas: '108-88-3', cls: 'flammable', warn: '易燃；神经毒性；同时属易制毒第三类' },
      { name: '苯酚', en: 'Phenol', alias: '石炭酸', cas: '108-95-2', cls: 'toxic', warn: '腐蚀与全身毒性，可经皮吸收' },
      { name: '甲醛溶液', en: 'Formaldehyde solution', alias: '福尔马林', cas: '50-00-0', cls: 'toxic', warn: '确认致癌物；须通风橱内操作' },
      { name: '丙烯酰胺', en: 'Acrylamide', alias: '—', cas: '79-06-1', cls: 'toxic', warn: '神经毒性与致癌；须防粉尘' },
      { name: '硫酸', en: 'Sulfuric acid', alias: '—', cas: '7664-93-9', cls: 'corrosive', warn: '强腐蚀；稀释须酸入水；同时属易制毒第三类' },
      { name: '盐酸', en: 'Hydrochloric acid', alias: '氢氯酸', cas: '7647-01-0', cls: 'corrosive', warn: '强腐蚀与挥发性；同时属易制毒第三类' },
      { name: '硝酸', en: 'Nitric acid', alias: '—', cas: '7697-37-2', cls: 'oxidizing', warn: '强氧化与腐蚀；同时属易制爆' },
      { name: '磷酸', en: 'Phosphoric acid', alias: '—', cas: '7664-38-2', cls: 'corrosive', warn: '腐蚀性；远离碱' },
      { name: '氢氧化钠', en: 'Sodium hydroxide', alias: '烧碱；火碱', cas: '1310-73-2', cls: 'corrosive', warn: '强腐蚀；溶解放热' },
      { name: '氢氧化钾', en: 'Potassium hydroxide', alias: '苛性钾', cas: '1310-58-3', cls: 'corrosive', warn: '强腐蚀；远离酸' },
      { name: '氨水', en: 'Ammonia solution', alias: '氢氧化铵', cas: '1336-21-6', cls: 'corrosive', warn: '挥发性强；严禁与次氯酸盐混合' },
      { name: '氢氟酸', en: 'Hydrofluoric acid', alias: '氟化氢溶液', cas: '7664-39-3', cls: 'corrosive', warn: '渗透性强，可致深层坏死与低钙血症；须备葡萄糖酸钙' },
      { name: '过氧化氢', en: 'Hydrogen peroxide', alias: '双氧水', cas: '7722-84-1', cls: 'oxidizing', warn: '强氧化；同时属易制爆' },
      { name: '高锰酸钾', en: 'Potassium permanganate', alias: '灰锰氧', cas: '7722-64-7', cls: 'oxidizing', warn: '强氧化；同时属易制毒第三类、易制爆' },
      { name: '重铬酸钾', en: 'Potassium dichromate', alias: '红矾钾', cas: '7778-50-9', cls: 'oxidizing', warn: '六价铬致癌；同时属易制爆' },
      { name: '过硫酸铵', en: 'Ammonium persulfate', alias: 'APS', cas: '7727-54-0', cls: 'oxidizing', warn: '氧化性；受潮结块勿研磨' },
      { name: '硝酸银', en: 'Silver nitrate', alias: '—', cas: '7761-88-8', cls: 'oxidizing', warn: '氧化性与腐蚀；避光保存' },
      { name: '金属钠', en: 'Sodium', alias: '—', cas: '7440-23-5', cls: 'flammable', warn: '遇水放氢燃烧；同时属易制爆' },
      { name: '硫磺', en: 'Sulfur', alias: '硫', cas: '7704-34-9', cls: 'flammable', warn: '易燃固体；同时属易制爆' },
      { name: '红磷', en: 'Red phosphorus', alias: '赤磷', cas: '7723-14-0', cls: 'flammable', warn: '易燃固体；与氧化剂混合即爆' },
      { name: '镁粉', en: 'Magnesium powder', alias: '—', cas: '7439-95-4', cls: 'flammable', warn: '遇水放氢；粉尘爆炸；同时属易制爆' },
      { name: '铝粉', en: 'Aluminium powder', alias: '—', cas: '7429-90-5', cls: 'flammable', warn: '粉尘爆炸；同时属易制爆' },
      { name: '乙炔', en: 'Acetylene', alias: '电石气', cas: '74-86-2', cls: 'compressed', warn: '极易燃；禁与铜、银、汞接触' },
      { name: '氢气', en: 'Hydrogen', alias: '—', cas: '1333-74-0', cls: 'compressed', warn: '极易燃；爆炸范围极宽' },
      { name: '氧气', en: 'Oxygen', alias: '—', cas: '7782-44-7', cls: 'compressed', warn: '助燃；阀门禁油' },
      { name: '氮气', en: 'Nitrogen', alias: '—', cas: '7727-37-9', cls: 'compressed', warn: '窒息性；密闭空间须测氧' },
      { name: '氩气', en: 'Argon', alias: '—', cas: '7440-37-1', cls: 'compressed', warn: '窒息性；比空气重，低处积聚' },
      { name: '二氧化碳', en: 'Carbon dioxide', alias: '—', cas: '124-38-9', cls: 'compressed', warn: '窒息性；干冰可致密闭空间超压' },
      { name: '一氧化碳', en: 'Carbon monoxide', alias: '—', cas: '630-08-0', cls: 'compressed', warn: '剧毒且易燃；须配固定式报警' },
      { name: '硫化氢', en: 'Hydrogen sulfide', alias: '—', cas: '7783-06-4', cls: 'compressed', warn: '剧毒且易燃；>100 ppm 致嗅觉麻痹' },
      { name: '氨', en: 'Ammonia', alias: '—', cas: '7664-41-7', cls: 'compressed', warn: '有毒、腐蚀、可燃；须强制排风' },
      { name: '氯气', en: 'Chlorine', alias: '—', cas: '7782-50-5', cls: 'compressed', warn: '剧毒；IDLH 10 ppm' },
      { name: '二氧化硫', en: 'Sulfur dioxide', alias: '—', cas: '7446-09-5', cls: 'compressed', warn: '有毒腐蚀；比空气重' },
      { name: '一氧化氮', en: 'Nitric oxide', alias: 'NO', cas: '10102-43-9', cls: 'compressed', warn: '氧化性与毒性；遇空气生成 NO₂' },
      { name: '二氧化氮', en: 'Nitrogen dioxide', alias: 'NO₂', cas: '10102-44-0', cls: 'compressed', warn: '吸入后延迟性肺水肿' },
      { name: '环氧乙烷', en: 'Ethylene oxide', alias: 'EO', cas: '75-21-8', cls: 'compressed', warn: '致癌、易燃、爆炸范围极宽' },
      { name: '六氟化硫', en: 'Sulfur hexafluoride', alias: 'SF₆', cas: '2551-62-4', cls: 'compressed', warn: '强温室气体；窒息性' },
      { name: '一氧化二氮', en: 'Nitrous oxide', alias: '笑气', cas: '10024-97-2', cls: 'compressed', warn: '助燃；长期暴露影响维生素 B12' }
    ]
  }
];
