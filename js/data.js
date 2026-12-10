/*
 * 纪念网站 · 案件库
 * 来源：/资料库（用户整理的信息收集库「持续搜索_最新」，2026-12-09）
 *
 * 认定标签 label：
 *   red    = 已认定（仇恨犯罪或种族加重罪定罪 / 认罪）
 *   orange = 已起诉／立案（以仇恨犯罪起诉，或执法机构作为仇恨犯罪调查）
 *   yellow = 有族裔针对证据（有种族言论或族裔针对性证据，但未以仇恨犯罪起诉）
 *   watch  = 待观察（社区广泛悼念，暂无公开的族裔动机证据；不计入统计）
 * 分区 section：featured（本站献给的人）/ main（欧美澳新）/ asianface（亚洲面孔·误认）/ region（东南亚·太平洋·非洲·中亚）/ watch（待观察）
 * kind：person（有名字的人）/ unnamed（姓名未公开的人）/ event（多人或群体事件）
 * 原则：不写血腥细节；不突出行凶者姓名、照片和族裔；审理中案件用“被控”。
 */

window.MEMORIAL = {
  updated: "2026-12-09",

  labels: {
    red: { mark: "已认定", desc: "以仇恨犯罪或种族加重罪定罪，或者量刑时认定了仇恨动机" },
    orange: { mark: "已起诉／立案", desc: "以仇恨犯罪罪名起诉，或者执法机构作为仇恨犯罪调查" },
    yellow: { mark: "有族裔针对证据", desc: "有种族言论或族裔针对性的证据，但没有以仇恨犯罪起诉" },
    watch: { mark: "待观察", desc: "社区广泛悼念，但暂时没有公开证据证明族裔动机；不计入统计，持续跟踪" }
  },

  sections: {
    featured: "献给",
    main: "欧美澳新",
    asianface: "亚洲面孔",
    region: "东南亚 · 太平洋 · 非洲 · 中亚",
    watch: "待观察"
  },

  victims: [
    /* ═════════ 本站献给 ═════════ */
    {
      id: "jacky", section: "featured", label: null, kind: "person",
      name: "梁杰财", nameAlt: "Jacky Jie Cai Liang",
      age: 42, date: "2026-11-25", place: "美国 · 纽约布鲁克林",
      outcome: "遇难（12月4日）",
      summary: "广东恩平人，厨师。下班回家的地铁上遭到围殴，九天后离开了这个世界。",
      link: "#who"
    },

    /* ═════════ 欧美澳新 ═════════ */
    {
      id: "mok", section: "main", label: "red", kind: "person",
      name: "Jonathan Mok", nameAlt: "新加坡华裔留学生",
      age: 23, date: "2020-02-24", place: "英国 · 伦敦牛津街",
      outcome: "重伤",
      summary: "疫情刚开始时，他在伦敦街头被一群青少年围殴，面部严重受伤，需要手术。",
      detail: [
        "Jonathan Mok 当时是伦敦大学学院（UCL）的法律系学生。2020年2月，他在牛津街附近被一群青少年袭击，袭击者喊着类似 “we don't want your coronavirus in our country” 的话。",
        "他面部严重受伤，需要手术。一名少年被以种族加重的严重伤害罪（racially aggravated GBH）定罪，法院认定这次袭击出于种族动机。",
        "这是疫情初期英国反亚裔暴力最早被广泛报道的案件之一。"
      ],
      legal: "种族加重罪定罪（racially aggravated GBH）",
      sources: [{ t: "BBC" }, { t: "ITV" }, { t: "英国皇家检控署（CPS）声明" }, { t: "Taiwan News", u: "https://www.taiwannews.com.tw/news/3891195" }]
    },
    {
      id: "van92", section: "main", label: "orange", kind: "unnamed",
      name: "一位92岁的华裔老人", nameAlt: "患有失智症 · 姓名未公开",
      age: 92, date: "2020-03-13", place: "加拿大 · 温哥华东区",
      outcome: "受伤",
      summary: "他在便利店里，被人用和新冠病毒有关的种族言论辱骂，然后被推出店外，头部着地。",
      detail: [
        "2020年3月13日，温哥华东区一家便利店里，一名男子对一位92岁、患有失智症的华裔老人大喊和新冠病毒有关的种族言论，随后把他推出店外。老人倒地，头部受伤。",
        "温哥华警方公开了监控视频并寻求起诉，认为这起事件具有种族动机。它成了加拿大疫情初期反亚裔暴力的标志性案件之一。",
        "我们不知道他的名字。他是最需要被保护的那种人。"
      ],
      legal: "温哥华警方认定具有种族动机特征，寻求起诉",
      sources: [{ t: "South China Morning Post", u: "https://www.scmp.com/news/article/3090820/anti-asian-covid-19-hate-vancouver-police-seek-charges-against-man-who-threw" }, { t: "CBC" }, { t: "温哥华警方声明" }]
    },

    // 亚特兰大六位女性
    {
      id: "atl-tan", section: "main", label: "orange", kind: "person", eventKey: "atlanta",
      name: "谭晓洁", nameAlt: "Xiaojie “Emily” Tan",
      age: 49, date: "2021-03-16", place: "美国 · 乔治亚州 Acworth",
      outcome: "遇难",
      summary: "Young’s Asian Massage 的老板。她从中国来到美国，经营着这家小店，有一个女儿。"
    },
    {
      id: "atl-feng", section: "main", label: "orange", kind: "person", eventKey: "atlanta",
      name: "冯道有", nameAlt: "Daoyou Feng",
      age: 44, date: "2021-03-16", place: "美国 · 乔治亚州 Acworth",
      outcome: "遇难",
      summary: "在店里工作的华裔女性。她的名字，是很多人在那个春天第一次念出来的。"
    },
    {
      id: "atl-grant", section: "main", label: "orange", kind: "person", eventKey: "atlanta",
      name: "Hyun Jung Grant", nameAlt: "韩裔",
      age: 51, date: "2021-03-16", place: "美国 · 乔治亚州 Atlanta",
      outcome: "遇难",
      summary: "一位单身母亲，独自抚养两个儿子。"
    },
    {
      id: "atl-kim", section: "main", label: "orange", kind: "person", eventKey: "atlanta",
      name: "Suncha Kim", nameAlt: "韩裔",
      age: 69, date: "2021-03-16", place: "美国 · 乔治亚州 Atlanta",
      outcome: "遇难",
      summary: "一位祖母，有孩子，也有孙辈。"
    },
    {
      id: "atl-park", section: "main", label: "orange", kind: "person", eventKey: "atlanta",
      name: "Soon Chung Park", nameAlt: "韩裔",
      age: 74, date: "2021-03-16", place: "美国 · 乔治亚州 Atlanta",
      outcome: "遇难",
      summary: "六位遇难女性里最年长的一位。"
    },
    {
      id: "atl-yue", section: "main", label: "orange", kind: "person", eventKey: "atlanta",
      name: "Yong Ae Yue", nameAlt: "韩裔",
      age: 63, date: "2021-03-16", place: "美国 · 乔治亚州 Atlanta",
      outcome: "遇难",
      summary: "一位母亲，有两个儿子。"
    },

    {
      id: "brooklyn3", section: "main", label: "orange", kind: "event",
      name: "布鲁克林的三位亚裔", nameAlt: "64岁女性 · 32岁女性 · 77岁男性",
      age: null, date: "2021-03-05", dateText: "2021年3月至4月", place: "美国 · 纽约布鲁克林",
      outcome: "受伤",
      summary: "一个月里，三位亚裔在布鲁克林先后被推倒、拖拽。检方以仇恨犯罪起诉。",
      detail: [
        "2021年3月5日，一位64岁的亚裔女性被推倒；3月22日，一位32岁的亚裔女性遭到拖拽袭击；4月5日，一位77岁的亚裔男性被推倒。",
        "布鲁克林地方检察官办公室以仇恨犯罪形式的伤害罪和恐吓罪，对同一名男子提起起诉。",
        "他们的名字没有出现在公开报道里。"
      ],
      legal: "以仇恨犯罪形式的伤害罪、恐吓罪起诉",
      sources: [{ t: "布鲁克林地方检察官办公室", u: "https://www.brooklynda.org/2021/05/27/brooklyn-man-arraigned-on-indictment-charging-him-with-assault-and-menacing-as-hate-crimes-related-to-three-anti-asian-hate-incidents/" }]
    },
    {
      id: "ma", section: "main", label: "red", kind: "person",
      name: "马耀盘", nameAlt: "Yao Pan Ma",
      age: 61, date: "2021-04-23", place: "美国 · 纽约东哈莱姆",
      outcome: "遇难（八个月后）",
      summary: "他靠捡拾瓶罐补贴家用。那个晚上，他在街头被人从背后袭击，从此再也没有醒来。",
      detail: [
        "马耀盘是从中国来的新移民。疫情期间，他每天傍晚在街头捡拾可回收的瓶罐，补贴家用。",
        "2021年4月23日晚上，他在东哈莱姆125街捡瓶罐时，被人从背后打倒，头部遭到重创。此后他一直昏迷，2021年12月31日去世。",
        "曼哈顿检方以仇恨犯罪形式的谋杀罪起诉，袭击者后来以仇恨犯罪形式的过失杀人罪认罪。检方认定，袭击者是因为种族而选中了他。",
        "他有妻子和两个孩子。"
      ],
      legal: "以仇恨犯罪形式的过失杀人罪认罪",
      sources: [
        { t: "曼哈顿地方检察官办公室", u: "https://manhattanda.org/d-a-bragg-announces-hate-crime-murder-charges-in-anti-asian-attack-of-yao-pan-ma-in-east-harlem/" },
        { t: "NBC News", u: "https://www.nbcnews.com/news/asian-america/new-york-man-pleads-guilty-head-stomping-death-chinese-immigrant-rcna65653" },
        { t: "BuzzFeed News", u: "https://www.buzzfeednews.com/article/juliareinstein/chinese-immigrant-dies-nyc-attack-injuries" },
        { t: "CNN", u: "https://www.cnn.com/2022/02/10/us/man-charged-asian-victim-nyc-high-hate-crime-reports" }
      ]
    },
    {
      id: "sanjose", section: "main", label: "orange", kind: "event",
      name: "圣何塞的亚裔女性们", nameAlt: "七十多起抢劫",
      age: null, date: "2021-06-01", dateText: "2021年", place: "美国 · 加州圣何塞",
      outcome: "多人受害",
      summary: "七十多起抢劫，专挑亚裔女性下手。警方逮捕了六人。",
      detail: [
        "2021年，加州圣何塞发生了七十多起专门针对亚裔女性的抢劫。",
        "警方调查后逮捕了六人，案件按带有仇恨加重情节的抢劫处理。"
      ],
      legal: "抢劫（仇恨加重情节）",
      sources: [{ t: "Los Angeles Times", u: "https://www.latimes.com/california/story/2021-12-17/six-arrested-after-investigation-into-robberies-targeting-asian-women-in-san-jose" }]
    },
    {
      id: "cheng", section: "main", label: "orange", kind: "person",
      name: "John Cheng", nameAlt: "台湾裔医生",
      age: 52, date: "2022-05-15", place: "美国 · 加州 Laguna Woods",
      outcome: "遇难",
      summary: "台湾人教会的午餐聚会上，枪手开枪。他冲上去阻止，被射中身亡。另有五人受伤。",
      detail: [
        "2022年5月15日，加州 Laguna Woods 一间台湾人长老教会正在举行午餐聚会。枪手事先封住了出口，然后开枪。",
        "52岁的医生 John Cheng 冲向枪手，为其他人争取了制服枪手的时间，自己中枪身亡。另外五人受伤，大多是年长的教友。",
        "执法部门认定，这是一起针对台湾社区的政治仇恨犯罪。联邦大陪审团以包括仇恨犯罪在内的多项罪名起诉了嫌疑人。"
      ],
      legal: "联邦仇恨犯罪起诉",
      sources: [{ t: "LA Times" }, { t: "AP News" }, { t: "橙县警长办公室" }, { t: "美国司法部声明" }]
    },
    {
      id: "nyc7", section: "main", label: "orange", kind: "event",
      name: "曼哈顿的七位亚裔女性", nameAlt: "连续袭击",
      age: null, date: "2022-03-13", dateText: "2022年3月", place: "美国 · 纽约曼哈顿",
      outcome: "受伤",
      summary: "七位亚裔女性在曼哈顿接连遭到袭击。嫌疑人以仇恨犯罪被起诉。",
      detail: [
        "2022年3月，七位亚裔女性在曼哈顿接连遭到同一名男子的袭击。",
        "嫌疑人被逮捕，并以仇恨犯罪形式的袭击罪被起诉。"
      ],
      legal: "以仇恨犯罪形式的袭击罪起诉",
      sources: [{ t: "AP News", u: "https://apnews.com/article/crime-new-york-arrests-manhattan-new-york-city-f7d55393dfe4c3da83129304bfabb352" }]
    },
    {
      id: "uws6", section: "main", label: "orange", kind: "event",
      name: "上西区的六位亚裔", nameAlt: "连续袭击",
      age: null, date: "2023-03-15", dateText: "2023年3月至4月", place: "美国 · 纽约曼哈顿上西区",
      outcome: "受伤",
      summary: "至少六位亚裔在上西区接连遭到袭击。检方以仇恨犯罪起诉。",
      detail: [
        "2023年3月到4月，曼哈顿上西区至少六位亚裔接连遭到袭击。",
        "曼哈顿地方检察官办公室以多项仇恨犯罪罪名提起起诉。"
      ],
      legal: "以仇恨犯罪起诉",
      sources: [{ t: "曼哈顿地方检察官办公室", u: "https://manhattanda.org/d-a-bragg-announces-hate-crime-indictments-in-string-of-anti-asian-attacks/" }]
    },

    /* ═════════ 亚洲面孔 ═════════ */
    {
      id: "cung", section: "asianface", label: "orange", kind: "person",
      name: "Bawi Cung 一家", nameAlt: "缅甸难民家庭",
      age: null, ageText: "父亲和两个孩子（3岁、6岁）", date: "2020-03-14", place: "美国 · 德州 Midland",
      outcome: "受伤",
      summary: "他们在超市里购物，一名男子拿刀刺向这一家人，包括两个孩子。据报道，袭击者以为他们是“传播病毒的中国人”。",
      detail: [
        "这一家人是来自缅甸的难民。2020年3月，他们在德州 Midland 的一家超市购物时，一名男子用刀袭击了他们：父亲脸部受伤，3岁和6岁的两个孩子也被刺伤。",
        "据报道，FBI 认为袭击者以为这一家人是“传播新冠病毒的中国人”，并将这起事件作为仇恨犯罪调查。",
        "他们不是中国人，也不是东亚人。但对仇恨来说，这从来都不重要。"
      ],
      legal: "FBI 作为仇恨犯罪调查（需与原始文件核对）",
      sources: [{ t: "Los Angeles Times", u: "https://www.latimes.com/world-nation/story/2021-03-05/anti-asian-crimes-harassment" }]
    },
    {
      id: "kari", section: "asianface", label: "red", kind: "person",
      name: "Vilma Kari", nameAlt: "菲律宾裔",
      age: 65, date: "2021-03-29", place: "美国 · 纽约曼哈顿中城",
      outcome: "重伤",
      summary: "她走在去教堂的路上，被人从背后踢倒、反复踩踏。袭击者对她喊：“你不属于这里。”",
      detail: [
        "2021年3月29日，65岁的 Vilma Kari 在曼哈顿中城被一名男子踢倒并反复踩踏，袭击者喊出了针对亚裔的辱骂和 “you don't belong here”。",
        "附近一栋楼的保安目睹了全过程，却关上了门。这一幕被监控拍了下来，震动了整个纽约。",
        "曼哈顿检方以仇恨犯罪起诉，袭击者认罪并被判刑。"
      ],
      legal: "以仇恨犯罪起诉，认罪并被判刑",
      sources: [{ t: "曼哈顿地方检察官办公室", u: "https://manhattanda.org/d-a-vance-announces-hate-crime-charges-against-man-who-attacked-65-year-old-asian-woman/" }, { t: "THE CITY" }, { t: "Axios" }]
    },
    {
      id: "tuason", section: "asianface", label: "orange", kind: "person",
      name: "Ron Tuason", nameAlt: "菲律宾裔 · 退伍军人",
      age: null, date: "2021-03-13", place: "美国 · 旧金山",
      outcome: "受伤",
      summary: "他是一名退伍军人。2021年3月，他在旧金山街头遭到袭击，案件被作为仇恨犯罪处理。",
      detail: [
        "2021年3月13日，菲律宾裔退伍军人 Ron Tuason 在旧金山遭到袭击。",
        "这是2021年初旧金山一连串针对亚裔社区的暴力事件之一，案件被作为仇恨犯罪处理。"
      ],
      legal: "作为仇恨犯罪处理（需与原始报道核对）",
      sources: [{ t: "San Francisco Chronicle", u: "https://www.sfchronicle.com/crime/article/A-wave-of-crimes-against-S-F-s-AAPI-community-16067951.php" }]
    },
    {
      id: "yuchang", section: "asianface", label: "yellow", kind: "person",
      name: "Danilo Yuchang", nameAlt: "菲律宾裔",
      age: 59, date: "2021-03-10", dateText: "2021年3月", place: "美国 · 旧金山",
      outcome: "重伤",
      summary: "2021年3月，他在旧金山遭到暴力袭击。那个月，旧金山的亚裔居民接连受到伤害。",
      detail: [
        "2021年3月，59岁的 Danilo Yuchang 在旧金山遭到暴力袭击。",
        "《洛杉矶时报》在报道旧金山亚裔居民接连遭受暴力时记录了他的遭遇。"
      ],
      legal: "未以仇恨犯罪起诉",
      sources: [{ t: "Los Angeles Times", u: "https://www.latimes.com/california/story/2021-03-18/brutal-attacks-scar-san-francisco-asian-residents" }]
    },
    {
      id: "nohollywood", section: "asianface", label: "orange", kind: "event",
      name: "北好莱坞的一个菲律宾裔家庭", nameAlt: "菲律宾裔",
      age: null, date: "2022-05-15", dateText: "2022年5月", place: "美国 · 洛杉矶北好莱坞",
      outcome: "受伤",
      summary: "一个菲律宾裔家庭遭到反亚裔袭击。嫌疑人被捕并被起诉。",
      detail: [
        "2022年5月，洛杉矶北好莱坞一个菲律宾裔家庭遭到反亚裔袭击。",
        "嫌疑人被逮捕并被起诉。"
      ],
      legal: "被捕并被起诉（需与原始报道核对罪名）",
      sources: [{ t: "Los Angeles Times", u: "https://www.latimes.com/california/story/2022-06-22/suspect-in-north-hollywood-anti-asian-attack-is-arrested-charged" }]
    },

    /* ═════════ 区域专章 ═════════ */
    {
      id: "zm-cao", section: "region", label: "yellow", kind: "person", eventKey: "zambia",
      name: "曹桂芳", nameAlt: "Cao Guifang",
      age: 52, date: "2020-05-24", place: "赞比亚 · 卢萨卡",
      outcome: "遇难",
      summary: "她和两位同胞在自己经营的仓库里遇害。"
    },
    {
      id: "zm-bao", section: "region", label: "yellow", kind: "person", eventKey: "zambia",
      name: "鲍俊斌", nameAlt: "Bao Junbin",
      age: 58, date: "2020-05-24", place: "赞比亚 · 卢萨卡",
      outcome: "遇难",
      summary: "离家万里，在异国经营一间纺织仓库。"
    },
    {
      id: "zm-fan", section: "region", label: "yellow", kind: "person", eventKey: "zambia",
      name: "范敏杰", nameAlt: "Fan Minjie",
      age: 33, date: "2020-05-24", place: "赞比亚 · 卢萨卡",
      outcome: "遇难",
      summary: "三人中最年轻的一位，三十三岁。"
    },
    {
      id: "sb", section: "region", label: "yellow", kind: "event",
      name: "霍尼亚拉唐人街", nameAlt: "Honiara Chinatown",
      age: null, date: "2021-11-24", place: "所罗门群岛 · 霍尼亚拉",
      outcome: "唐人街被焚",
      summary: "政治抗议演变成骚乱，唐人街成了纵火和洗劫的重点目标。上百家华人商铺被毁，烧毁的建筑里发现了三具遗体。",
      detail: [
        "2021年11月24日至27日，针对政府的抗议在首都霍尼亚拉演变成骚乱，唐人街是纵火和洗劫的重点区域，报道称上百家华人商铺受损。",
        "在唐人街被烧毁的建筑里发现了三具烧焦的遗体，身份还有待核实。",
        "多方说法：当地政府称这是“政治抗议失控”；华人社团称是针对华人商铺的袭击；国际媒体认为，2019年外交承认的转向、经济不满和地方政治矛盾交织在一起，华人商铺因为显眼和经济地位而成为目标。",
        "本站记录这些背景，但不把个别人的行为归咎于整个当地民族。"
      ],
      legal: "当地没有仇恨犯罪立法；族裔针对性依据华人社团和多家媒体的报道",
      sources: [{ t: "AP" }, { t: "SCMP" }, { t: "CNN" }, { t: "NYT" }, { t: "所罗门群岛华人协会声明" }]
    },
    {
      id: "pg", section: "region", label: "yellow", kind: "event",
      name: "莫尔兹比港的华人商铺", nameAlt: "Port Moresby",
      age: null, date: "2024-01-10", place: "巴布亚新几内亚 · 莫尔兹比港、莱城",
      outcome: "商铺被洗劫，两人受伤",
      summary: "警察罢工造成执法真空，骚乱中多家华人商铺遭到洗劫，两名中国公民受伤。",
      detail: [
        "2024年1月，公职人员（包括警察）因工资被错误扣减而罢工，执法真空引发全国骚乱，至少十五人死亡。",
        "多家华人商铺被洗劫、损毁，两名中国公民受伤。",
        "背景中劳资和经济纠纷与族裔因素交织在一起，本站如实记录，不夸大也不回避。"
      ],
      legal: "当地没有仇恨犯罪立法",
      sources: [{ t: "BBC" }, { t: "SCMP" }, { t: "Guardian" }, { t: "AFP" }, { t: "中国驻巴新使馆声明（作为线索）" }]
    },
    {
      id: "tj", section: "region", label: "yellow", kind: "event",
      name: "塔阿边境的中国工人", nameAlt: "Tajikistan–Afghanistan border",
      age: null, date: "2025-11-20", dateText: "2025年11月下旬", place: "塔吉克斯坦 · 哈特隆州、戈尔诺-巴达赫尚",
      outcome: "至少五人遇难",
      summary: "武装分子从阿富汗一侧越境，两次袭击中资矿区和公路工地，至少五名中国工人遇难。",
      detail: [
        "2025年11月下旬，武装分子从阿富汗一侧越境，先后袭击了中资金矿和公路建设工地，一次三人遇难，一次两人遇难。",
        "背景是边境安全问题和武装冲突。这些工人只是去那里工作的普通人。"
      ],
      legal: "武装袭击；动机与背景持续核实",
      sources: [{ t: "The Diplomat" }, { t: "塔吉克斯坦官方声明" }, { t: "中国使馆回应（作为线索）" }]
    },

    /* ═════════ 待观察 ═════════ */
    {
      id: "vicha", section: "watch", label: "watch", kind: "person",
      name: "Vicha Ratanapakdee", nameAlt: "泰裔 · 爷爷",
      age: 84, date: "2021-01-28", place: "美国 · 旧金山",
      outcome: "遇难",
      summary: "他每天早上都出门散步。那天早上，他被人猛地推倒在地，两天后去世。",
      detail: [
        "2021年1月28日早上，84岁的 Vicha Ratanapakdee 在旧金山家附近散步时被人猛推倒地，头部受伤，两天后去世。",
        "他的死成为疫情期间反亚裔暴力的标志性事件之一，“Stop Asian Hate” 的呼声由此传遍全美。",
        "嫌疑人被控谋杀，但没有被以仇恨犯罪起诉。家属和社区至今仍在追问。"
      ],
      legal: "被控谋杀；未以仇恨犯罪起诉",
      sources: [{ t: "San Francisco Chronicle", u: "https://www.sfchronicle.com/crime/article/SF-man-charged-with-murder-in-death-of-Thai-15916355.php" }]
    },
    {
      id: "oak91", section: "watch", label: "watch", kind: "unnamed",
      name: "一位91岁的老人", nameAlt: "姓名未公开",
      age: 91, date: "2021-01-31", place: "美国 · 奥克兰唐人街",
      outcome: "受伤",
      summary: "他在唐人街走路时，被人从背后猛推，脸朝下摔在地上。同一天，还有一位60岁和一位55岁的亚裔被推倒。",
      detail: [
        "2021年1月31日中午，一名男子在奥克兰唐人街接连推倒了三位亚裔：一位91岁、一位60岁、一位55岁。",
        "视频在网上广泛传播，和同一周旧金山 Vicha Ratanapakdee 的死一起，让全美开始关注针对亚裔长者的暴力。",
        "嫌疑人被捕，被控多项重罪袭击。我们不知道他们的名字。"
      ],
      legal: "被控多项袭击重罪",
      sources: [{ t: "CNN", u: "https://www.cnn.com/2021/02/08/us/asian-american-attacks-bay-area/index.html" }, { t: "The Guardian", u: "https://www.theguardian.com/us-news/2021/feb/09/california-arrest-attack-oakland-chinatown-asian-hate-crimes" }]
    },
    {
      id: "sf67", section: "watch", label: "watch", kind: "unnamed",
      name: "唐人街洗衣店里的一位67岁男子", nameAlt: "姓名未公开",
      age: 67, date: "2021-02-23", place: "美国 · 旧金山唐人街",
      outcome: "受伤",
      summary: "他在一家洗衣店里遭到抢劫和殴打。",
      detail: ["2021年2月23日，旧金山唐人街一家洗衣店里，一位67岁的男子遭到抢劫和殴打。这是2021年初旧金山一连串针对亚裔社区的暴力事件之一。"],
      legal: "抢劫袭击；仇恨动机待核实",
      sources: [{ t: "San Francisco Chronicle", u: "https://www.sfchronicle.com/crime/article/A-wave-of-crimes-against-S-F-s-AAPI-community-16067951.php" }]
    },
    {
      id: "xie", section: "watch", label: "watch", kind: "person",
      name: "谢小珍", nameAlt: "Xiao Zhen Xie",
      age: 76, date: "2021-03-17", dateText: "2021年3月", place: "美国 · 旧金山市场街",
      outcome: "受伤",
      summary: "七十六岁的她在市场街遭到袭击。辩护律师称这起袭击“不是出于种族动机”，社区对此存在争议。",
      detail: [
        "2021年3月，76岁的华裔老人谢小珍在旧金山市场街遭到袭击。",
        "嫌疑人的律师称袭击不是出于种族动机，社区对此存在争议。按本站标准列入待观察。"
      ],
      legal: "动机存在争议",
      sources: [{ t: "CBS San Francisco", u: "https://www.cbsnews.com/sanfrancisco/news/asian-american-attack-elderly-woman-san-francisco-not-racially-motivated-attorney-says/" }]
    },
    {
      id: "sf8563", section: "watch", label: "watch", kind: "unnamed",
      name: "市场街的两位亚裔老奶奶", nameAlt: "85岁 · 63岁 · 姓名未公开",
      age: null, date: "2021-05-04", dateText: "2021年5月", place: "美国 · 旧金山市场街",
      outcome: "重伤",
      summary: "她们在等公交车时被人持刀刺伤。",
      detail: ["2021年5月，一位85岁和一位63岁的亚裔女性在旧金山市场街被人持刀刺伤。警方公布了嫌疑人身份。"],
      legal: "嫌疑人被捕；仇恨动机待核实",
      sources: [{ t: "CBS San Francisco", u: "https://www.cbsnews.com/sanfrancisco/news/asian-american-attacks-san-francisco-police-identify-suspect-market-street-stabbing-2-women/" }]
    },
    {
      id: "sheffield", section: "watch", label: "watch", kind: "event",
      name: "谢菲尔德的中国留学生们", nameAlt: "Sheffield",
      age: null, date: "2021-09-15", dateText: "2021年", place: "英国 · 谢菲尔德",
      outcome: "受伤",
      summary: "多名中国留学生在谢菲尔德接连遭到袭击。",
      detail: ["多名中国留学生在英国谢菲尔德接连遭到袭击。动机和司法认定需要和原始报道逐项核对。"],
      legal: "需与原始报道核对",
      sources: [{ t: "BBC", u: "https://www.bbc.co.uk/news/uk-england-south-yorkshire-62439096" }]
    },
    {
      id: "guiying", section: "watch", label: "watch", kind: "person",
      name: "马桂英", nameAlt: "GuiYing Ma",
      age: 61, date: "2021-11-26", dateText: "2021年11月", place: "美国 · 纽约皇后区",
      outcome: "遇难（次年2月）",
      summary: "她在家门口扫人行道时，被人用石块击中头部。几个月后，她离开了。",
      detail: [
        "2021年11月，61岁的华裔女性马桂英在纽约皇后区遭到袭击，头部被石块击中，几个月后去世。",
        "公开信息里没有确认的种族动机证据，按本站标准列入待观察。"
      ],
      legal: "未以仇恨犯罪起诉",
      sources: [{ t: "The New York Times", u: "https://www.nytimes.com/2022/03/01/nyregion/guiying-ma-queens-new-york-attack.html" }]
    },
    {
      id: "go", section: "watch", label: "watch", kind: "person",
      name: "Michelle Go", nameAlt: "亚裔",
      age: 40, date: "2022-01-15", place: "美国 · 纽约时代广场地铁站",
      outcome: "遇难",
      summary: "她在时代广场站台等车，被人推下站台，被驶入的列车撞击身亡。",
      detail: [
        "2022年1月15日早上，40岁的 Michelle Go 在时代广场地铁站候车时，被一名男子推下站台，遇难身亡。",
        "她生前长期做志愿者，帮助无家可归的人。",
        "警方表示，目前没有证据显示她是因为种族而被选中。社区在疫情期间反亚裔暴力的背景下广泛悼念她。"
      ],
      legal: "未以仇恨犯罪起诉",
      sources: [{ t: "NYT" }, { t: "Gothamist" }]
    },
    {
      id: "lee", section: "watch", label: "watch", kind: "person",
      name: "Christina Yuna Lee", nameAlt: "韩裔",
      age: 35, date: "2022-02-13", place: "美国 · 纽约曼哈顿华埠",
      outcome: "遇难",
      summary: "那天凌晨，她刚回到家，被一名男子尾随进了公寓。",
      detail: [
        "2022年2月13日凌晨，35岁的 Christina Yuna Lee 被一名男子尾随进入她在曼哈顿华埠的公寓，遇害身亡。",
        "检方没有以仇恨犯罪起诉。这起案件发生在反亚裔暴力的高峰时期，让很多亚裔女性感到恐惧，社区为她举行了大规模悼念。"
      ],
      legal: "被控谋杀；未以仇恨犯罪起诉",
      sources: [{ t: "NYT" }, { t: "Gothamist" }, { t: "曼哈顿地方检察官办公室" }]
    },
    {
      id: "car", section: "watch", label: "watch", kind: "event",
      name: "班巴里金矿的九个人", nameAlt: "Chimbolo, Central African Republic",
      age: null, date: "2023-03-19", place: "中非共和国 · 班巴里附近",
      outcome: "九人遇难",
      summary: "武装分子袭击中资金矿，九名中国工人遇难。",
      detail: [
        "2023年3月，中非共和国班巴里附近的 Chimbolo 金矿遭到武装袭击，九名中国公民遇难。",
        "背景是长期的武装冲突和资源争夺。目前还没有证据显示这是针对华人的族裔暴力，本站将其列入待观察，如实记录。"
      ],
      legal: "武装袭击；袭击者身份和动机仍有争议",
      sources: [{ t: "Al Jazeera" }, { t: "中国外交部声明（作为线索）" }]
    },
    {
      id: "sf88", section: "watch", label: "watch", kind: "unnamed",
      name: "一位88岁的华裔老奶奶", nameAlt: "姓名未公开",
      age: 88, date: "2023-07-21", place: "美国 · 旧金山联合广场附近",
      outcome: "重伤",
      summary: "她在街上被踢打、摔倒在地，严重内出血。我们不知道她的名字。"
    },
    {
      id: "sf86", section: "watch", label: "watch", kind: "unnamed",
      name: "一位86岁的亚裔老奶奶", nameAlt: "姓名未公开",
      age: 86, date: "2023-07-10", place: "美国 · 旧金山 Tenderloin",
      outcome: "髋骨骨折",
      summary: "她被人推倒在地，髋骨摔断了。我们不知道她的名字。"
    },
    {
      id: "wu", section: "watch", label: "watch", kind: "person",
      name: "吴艳芳", nameAlt: "Yan Fang Wu",
      age: 63, date: "2023-07-03", place: "美国 · 旧金山 Bayview",
      outcome: "遇难",
      summary: "她下了公交车，步行回家。一个陌生人从背后推倒了她。她的丈夫赶到时，她已经倒在地上。",
      detail: [
        "2023年7月3日傍晚，63岁的吴艳芳在旧金山 Bayview 区下了公交车，步行回家时被一名陌生女性从背后推倒，头部受伤，两天后去世。她身上的财物没有丢失。",
        "她的孩子在中国。",
        "警方按严重袭击处理。华人社区认为，这又是一起针对年长亚裔女性的无端暴力。"
      ],
      legal: "按严重袭击处理",
      sources: [{ t: "The San Francisco Standard", u: "https://www.sfstandard.com/2023/07/24/asian-females-elder-attacked/" }, { t: "Wind Newspaper" }]
    },
    {
      id: "zhewang", section: "watch", label: "watch", kind: "person",
      name: "Zhe Wang", nameAlt: "中国留学生",
      age: 31, date: "2024-03-15", dateText: "2024年3月", place: "英国 · 伦敦 Lewisham",
      outcome: "遇难",
      summary: "她是一名来自中国的留学生，在伦敦被刺身亡。",
      detail: ["2024年3月，31岁的中国留学生 Zhe Wang 在伦敦 Lewisham 被刺身亡。目前没有公开证据显示族裔动机，按本站标准列入待观察。"],
      legal: "动机待核实",
      sources: [{ t: "MyLondon", u: "https://www.mylondon.news/news/south-london-news/woman-stabbed-death-lewisham-named-28897688" }]
    },
    {
      id: "kakiuchi", section: "watch", label: "watch", kind: "person",
      name: "Wataru Kakiuchi", nameAlt: "日本厨师",
      age: 32, date: "2024-06-05", place: "加拿大 · 温哥华唐人街",
      outcome: "遇难",
      summary: "他是一名年轻的厨师。那天凌晨，他在唐人街附近等人来接他，被刺身亡。",
      detail: [
        "2024年6月5日凌晨，32岁的日本厨师 Wataru Kakiuchi 在温哥华唐人街附近被刺身亡。温哥华市长称这是“毫无意义的暴力”。",
        "嫌疑人被控二级谋杀。目前没有被认定为仇恨犯罪。"
      ],
      legal: "被控二级谋杀",
      sources: [{ t: "CBC", u: "https://www.cbc.ca/news/canada/british-columbia/wataru-kakiuchi-death-chinatown-charges-laid-1.7232890" }, { t: "Vancouver Sun" }, { t: "AsAmNews" }]
    },
    {
      id: "kitwe", section: "watch", label: "watch", kind: "person",
      name: "范先生", nameAlt: "江西籍 · 全名未公开",
      age: null, date: "2024-08-15", dateText: "2024年8月", place: "赞比亚 · 基特韦",
      outcome: "遇难",
      summary: "一位来自江西的中国公民，在赞比亚基特韦遭到抢劫袭击，不幸遇难。",
      detail: ["2024年8月，一位江西籍的范先生在赞比亚基特韦遭到抢劫袭击，不幸遇难。目前的信息只有中国驻赞比亚使馆的通报，按本站标准列入待观察，等待更多独立来源。"],
      legal: "抢劫袭击；族裔动机待核实",
      sources: [{ t: "中国驻赞比亚使馆通报（作为线索）" }]
    },
    {
      id: "sydney", section: "watch", label: "watch", kind: "event",
      name: "Eastgardens 的一对华人夫妇", nameAlt: "男42岁 · 女40岁",
      age: null, date: "2025-05-22", place: "澳大利亚 · 悉尼 Eastgardens",
      outcome: "受伤",
      summary: "一对来自中国的夫妇遭到约七名青少年围殴，妻子手指骨折、视力受损。近三万人签名请愿。",
      detail: [
        "2025年5月，悉尼 Eastgardens 一对来自中国的夫妇遭到约七名12到16岁的青少年袭击。妻子被打倒后遭到反复踢打，全身多处淤伤、手指骨折、视力受损。",
        "华人社区反应强烈，近三万人签名请愿，要求改革青少年司法制度。多名未成年人被控袭击罪。",
        "警方没有确认种族动机，按本站标准列入待观察。"
      ],
      legal: "多名未成年人被控袭击罪；种族动机未确认",
      sources: [{ t: "The Guardian", u: "https://www.theguardian.com/australia-news/2025/may/30/alleged-attack-on-chinese-couple-leads-30000-people-to-sign-petition-to-toughen-australian-youth-laws-ntwnfb" }, { t: "ABC News" }]
    },
    {
      id: "nigeria", section: "watch", label: "watch", kind: "event",
      name: "尼日利亚的中国工人", nameAlt: "多起袭击和绑架",
      age: null, date: "2025-09-06", dateText: "2024–2025年", place: "尼日利亚 · 多地",
      outcome: "多人遇袭、遇害",
      summary: "2024到2025年，尼日利亚多地发生针对中国工人的武装袭击和绑架。",
      detail: [
        "2024到2025年，尼日利亚多地发生针对中国工人的武装袭击和绑架，据路透社报道，2025年9月的一次袭击中，有保护中国工人的安保人员遇害。",
        "这些事件与绑架勒索、武装冲突交织在一起。是否属于针对华人的族裔暴力，还需要更多证据，按本站标准列入待观察。"
      ],
      legal: "武装袭击、绑架；族裔动机待核实",
      sources: [{ t: "Reuters", u: "https://www.reuters.com/world/china/gunmen-nigeria-attack-chinese-workers-kill-security-officials-2025-09-06/" }]
    },

    /* ═════════ 2018 · 2019 · 2026 补充（研究子代理，2026-12-09） ═════════ */
    {"id": "auckland18", "section": "main", "label": "red", "kind": "event", "name": "奥克兰的一个华裔家庭", "nameAlt": "新西兰华裔五口之家（含10岁、12岁儿童）", "ageText": "车内共五名家庭成员（含10岁、12岁儿童）", "date": "2018-03-15", "dateText": "2018年3月", "place": "新西兰 · 奥克兰 Āwhitu 半岛", "outcome": "五人受伤住院（最年幼儿童颅骨骨折）", "summary": "这户华裔家庭驾车出行时遭人高速追逐、种族辱骂并蓄意撞翻车辆，车内五人全部受伤住院。上诉法院最终裁定该案出于种族敌意，加重了刑期。", "detail": ["2018年3月，一个新西兰华裔家庭在奥克兰西南部的 Āwhitu 半岛驾车出行时，因轻微交通擦肩引发对方报复。袭击者在高速追逐并逼停车辆后，携带恶犬上前叫嚣针对亚裔的种族辱骂言论并威胁要伤害他们，随后蓄意驾车撞击该家庭的汽车，导致车辆翻覆，车内五人全部受伤住院，其中最年幼的孩子颅骨骨折。", "袭击者对危险驾驶及多项伤人罪名认罪。2019年7月，奥克兰高等法院初审时判处其两年六个月监禁，认为虽有恶劣种族辱骂但不足以认定袭击本身出于种族动机。新西兰检方随后就量刑明显过轻提出上诉。", "2020年5月1日，新西兰上诉法院推翻了初审对动机的认定，正式裁定这起袭击至少部分出于种族敌意，属于仇恨犯罪加重情节，并将刑期提高至四年九个月监禁。"], "legal": "上诉法院裁定存在种族敌意动机，改判四年九个月监禁", "sources": [{"t": "South China Morning Post", "u": "https://www.scmp.com/news/asia/australasia/article/3011619/new-zealand-man-admits-racist-road-rage-attack-ethnically"}, {"t": "Newstalk ZB / RNZ", "u": "https://www.newstalkzb.co.nz/news/crime/road-rage-attacker-fraser-milne-driven-by-racial-hatred/"}, {"t": "NextShark", "u": "https://nextshark.com/road-rage-auckland-sentence"}, {"t": "Aotearoa New Zealand Hate Map Report", "u": "https://static1.squarespace.com/static/62fac629e1fa83036abeda84/t/652ce39b958f231b730be134/1697440668235/Aotearoa+New+Zealand+Hate+Map+report+%281%29.pdf"}]},
    {"id": "quijencio18", "section": "asianface", "label": "yellow", "kind": "person", "name": "Marilyn Quijencio", "nameAlt": "菲律宾裔护士", "date": "2018-07-28", "place": "加拿大 · 多伦多地铁一号线", "outcome": "遭推搡拉扯，手机被抢", "summary": "一位菲律宾裔护士在上班途中搭乘地铁时，被误认为中国人而遭到“滚回中国”的辱骂，对方在拉扯中抢走了她的手机。", "detail": ["2018年7月28日下午，菲律宾裔护士 Marilyn Quijencio 与同事搭乘多伦多地铁一号线前往上班途中，拒绝了一名年轻乘客索要香烟和零钱的要求后遭到针对。对方冲她大喊“滚回中国去”等反华、排外辱骂，并在以为她用手机录像时上前强抢手机。", "双方在车厢内发生肢体推搡与拉扯，同车一名加拿大武装部队成员挺身录像并拉响紧急警报，袭击者在列车进站后带着手机逃离。", "2018年8月1日，一名19岁嫌疑人向多伦多警方自首，被控抢劫罪及违反缓刑规定，案件未以仇恨犯罪罪名起诉。"], "legal": "被控抢劫罪及违反缓刑规定；未以仇恨犯罪起诉", "sources": [{"t": "CTV News Toronto", "u": "https://www.ctvnews.ca/toronto/article/police-investigating-robbery-stemming-from-video-of-altercation-on-ttc-subway/"}, {"t": "Global News", "u": "https://globalnews.ca/news/4365694/suspect-charged-ttc-robbery/"}, {"t": "Daily Hive Toronto", "u": "https://dailyhive.com/toronto/toronto-ttc-subway-robbery-arrest"}, {"t": "Asia Times", "u": "https://asiatimes.com/2018/08/woman-charged-with-theft-after-racial-assault-on-filipina/"}]},
    {"id": "ottawa18", "section": "main", "label": "yellow", "kind": "person", "name": "Jenny Dao-D'Angelo", "nameAlt": "加拿大华裔女性", "date": "2018-09-14", "place": "加拿大 · 渥太华", "outcome": "被车辆撞击并遭击打肩部", "summary": "她推着婴儿并陪着母亲和88岁外祖母庆生后走向停车场，遭人驾车撞击、打伤肩部，并被辱骂“滚回你的国家”。", "detail": ["2018年9月14日，在加拿大出生的华裔女性 Jenny Dao-D'Angelo 刚与母亲、婴儿以及88岁的外祖母吃完生日午餐，在渥太华 Merivale 路的一处停车场走向自家车辆时，遭到一辆正急着等车位的汽车撞击，并在对方口出针对华人的种族辱骂、叫嚣“滚回你的国家”时肩部被击打。", "她拍摄了部分现场冲突视频并向警方报案。9月21日，渥太华警方表示在分别向双方了解情况后，决定不提起刑事指控，仅对涉事者予以口头警告。", "Jenny Dao-D'Angelo 在回应中表示，公布视频是希望社会正视仍然存在的反亚裔种族歧视。"], "legal": "警方口头警告涉事者，未提起刑事指控", "sources": [{"t": "Ottawa Citizen", "u": "https://ottawacitizen.com/news/local-news/no-charges-in-racially-charged-incident-caught-on-viral-video"}, {"t": "Global News", "u": "https://globalnews.ca/news/4474030/no-charges-alleged-racial-slur-ottawa/"}, {"t": "CityNews Ottawa", "u": "https://ottawa.citynews.ca/2018/09/20/ottawa-woman-alleges-racist-harassment-assault-in-parking-lot-1054387/"}]},
    {"id": "kitwe18", "section": "region", "label": "yellow", "kind": "event", "name": "基特韦的华人商铺与中资企业", "nameAlt": "赞比亚铜带省基特韦骚乱", "date": "2018-11-05", "place": "赞比亚 · 基特韦", "outcome": "多家华人商铺与中资冶炼厂遭袭击洗劫", "summary": "国有林业公司将被卖给中资的传言引发抗议并演变为骚乱，示威者高喊反华口号，专门冲击并洗劫了当地华人商铺及中资冶炼厂。", "detail": ["2018年11月5日，赞比亚铜带省基特韦多个社区因流传“国有木材与林业公司 ZAFFICO 将被出售给中资私人买家”的传言爆发抗议，随后演变为骚乱。", "当地独立媒体报道显示，抗议的锯木工人与居民封锁道路并高喊反华及反政府口号，指责当局偏袒中国人而挤压当地生计；多家位于 Kawama 等社区的华人商铺以及位于 Racecourse 的一家中资铜冶炼厂遭到强闯和洗劫。警方随后逮捕了逾百名涉事人员。", "多方说法：赞比亚政府否认出售 ZAFFICO 并指责反对派煽动排华情绪；当地独立媒体和社区记录则指出，政治动员、就业与生计焦虑和反华针对性交织在一起，致使当地华人商户成为直接受害目标。"], "legal": "当地无专门仇恨犯罪立法；警方以暴乱和抢劫罪逮捕逾百人", "sources": [{"t": "News Diggers (Zambia)", "u": "https://diggers.news/local/2018/11/05/kitwe-residents-riot-over-zaffico-sale-again/"}, {"t": "Open Zambia", "u": "https://www.openzambia.com/politics/2018/11/6/over-100-picked-up-by-police-in-anti-china-protests-in-kitwe"}, {"t": "The Guardian (Nigeria)", "u": "https://guardian.ng/news/zambia-blames-opposition-for-anti-china-attacks/"}]},
    {"id": "huang19", "section": "watch", "label": "watch", "kind": "person", "name": "黄奕爱", "nameAlt": "Yik Oi Huang", "age": 88, "date": "2019-01-08", "place": "美国 · 旧金山访谷区", "outcome": "遇难（2020年1月3日伤重去世）", "summary": "88岁的她在社区公园晨练时遭残忍殴打和抢劫，一年后伤重离世。嫌疑人在13天内接连袭击了六名亚裔，但检方未以仇恨犯罪起诉。", "detail": ["2019年1月8日清晨，88岁的华裔老奶奶黄奕爱在旧金山访谷区（Visitacion Valley）公园晨练时遭到袭击和抢劫，头部及全身多处重伤，长期住院救治后于2020年1月3日离世。", "嫌疑人在2019年1月13天内接连作案，受害者中包括六名亚裔、三名长者和三名儿童。2025年11月4日，旧金山陪审团裁定嫌疑人一级谋杀、虐待长者、抢劫等25项重罪成立；检方按抢劫及暴力重罪审理此案，未正式以仇恨犯罪起诉，量刑程序因更换辩护律师延至2026年推进。", "亚裔社区对此案深感悲痛并持续关注长者安全。2024年6月，旧金山将该公园正式更名为“黄奕爱和平友谊公园”。因检方未认定或起诉仇恨动机，按本站标准列入待观察。"], "legal": "2025年11月被判一级谋杀等25项重罪成立（预计面临无期徒刑，量刑延至2026年）；未以仇恨犯罪起诉", "sources": [{"t": "CBS San Francisco", "u": "https://www.cbsnews.com/sanfrancisco/news/san-francisco-keonte-gathron-guilty-murder-yik-oi-huang-anti-asian-attacks/"}, {"t": "SFGate", "u": "https://www.sfgate.com/news/bayarea/article/89-Year-Old-Woman-Dies-Almost-A-Year-After-Brutal-14950622.php"}, {"t": "The Voice of San Francisco", "u": "https://thevoicesf.org/judge-fleming-appoints-attorney-for-convicted-killer-of-grandma-huang/"}, {"t": "世界日报", "u": "https://www.worldjournal.com/wj/story/121519/9119127?zh-cn"}]},
    {"id": "seaport19", "section": "main", "label": "orange", "kind": "event", "name": "海港城自助餐厅的三位华裔遇难者", "nameAlt": "潘富辉（Fufai Pun）· 伍灿强（Thang Ng）· 潘子密（Tsz Mat Pun）", "ageText": "34岁、60岁与50岁", "date": "2019-01-15", "place": "美国 · 纽约布鲁克林羊头湾", "outcome": "三人遇难", "summary": "袭击者持铁锤闯入中餐馆，绕开非亚裔员工，专门袭击三名华裔员工和店主，致三人全部遇难。检方以仇恨犯罪谋杀罪起诉。", "detail": ["2019年1月15日傍晚，一名男子持铁锤闯入纽约布鲁克林羊头湾的海港城自助餐厅（Seaport Buffet），明确告知店内一位拉丁裔员工不会伤害他，随后专门袭击店内的华裔工作人员。34岁的厨师潘富辉当日遇难，60岁的经理伍灿强于1月18日去世，50岁的合资店主兼主厨潘子密于1月24日伤重不治。", "袭击者向警方供称其因观看了一部电影而产生偏见，专门针对亚裔男性行凶。布鲁克林地方检察官办公室以一级谋杀、六项仇恨犯罪形式的二级谋杀等21项罪名起诉。", "2022年1月，布鲁克林最高法院采纳精神疾病免责的抗辩裁定，将袭击者无限期收押于安全精神医疗机构。这一司法结果引发遇难者家属及当地华人社区的强烈不满与抗议。"], "legal": "大陪审团以仇恨犯罪形式的谋杀罪等21项罪名起诉；2022年1月法院裁定因严重精神疾病不负刑责，无限期收押于精神医疗机构", "sources": [{"t": "布鲁克林地方检察官办公室", "u": "https://www.brooklynda.org/2019/02/04/brooklyn-man-indicted-on-multiple-counts-of-murder-including-as-a-hate-crime-for-allegedly-killing-three-asian-men-in-hammer-attack/"}, {"t": "CBS New York", "u": "https://www.cbsnews.com/newyork/news/restaurant-hammer-attack/"}, {"t": "Bklyner", "u": "https://bklyner.com/hammer-attack-death-two/"}]},
    {"id": "creteil19", "section": "main", "label": "red", "kind": "event", "name": "巴黎南郊183路公交沿线亚裔居民", "nameAlt": "Vitry-sur-Seine / Ivry-sur-Seine / 巴黎十三区", "date": "2019-01-28", "dateText": "2019年1月至5月", "place": "法国 · 维特里、伊夫里与巴黎十三区", "outcome": "约三十起暴力抢劫与袭击（十名受害者出庭）", "summary": "数月间，袭击者在巴黎南郊专门挑华裔与亚裔女性实施暴力抢劫，法国法院历史性地首次在此类街头案件中认定了种族主义加重情节。", "detail": ["2019年1月28日至5月12日期间，巴黎十三区以及南郊瓦勒德马恩省的伊夫里（Ivry-sur-Seine）和维特里（Vitry-sur-Seine）沿183路公交线路连续发生约三十起针对亚裔居民的抢劫与暴力袭击，受害者绝大多数为华裔及亚裔女性。袭击者受“华人常随身携带大量现金”的刻板偏见驱使，专门跟踪并暴力拉扯抢夺手提包。", "法国华裔青年协会（AJCF）等团体设立协助机制鼓励受害者报案，最终十名受害者出庭作证并成为民事当事方。", "2020年5月15日，克雷泰伊（Créteil）轻罪法庭历史性地首次在此类暴力抢劫案中裁定“种族主义加重情节”（circonstance aggravante de racisme）成立，判处三至六年监禁；2020年11月12日，巴黎上诉法院将主犯刑期进一步加重至四至七年监禁。"], "legal": "克雷泰伊轻罪法庭及巴黎上诉法院认定种族主义加重情节成立，终审判处四至七年监禁", "sources": [{"t": "法国华裔青年协会（AJCF）", "u": "https://www.lajcf.fr/post/retour-sur-l-affaire-agressions-asiatiques-dans-le-94"}, {"t": "France Bleu", "u": "https://www.francebleu.fr/infos/faits-divers-justice/la-parole-se-libere-dans-la-communaute-asiatique-apres-les-agressions-dans-le-val-de-marne-1559295656"}, {"t": "94.citoyens.com", "u": "https://94.citoyens.com/2020/val-de-marne-de-3-a-6-ans-de-prison-pour-les-agresseurs-de-personnes-asiatiques,15-05-2020.html"}]},
    {"id": "soltonsary19", "section": "watch", "label": "watch", "kind": "event", "name": "索尔顿萨里金矿的中国工人", "nameAlt": "Solton-Sary 金矿冲突 · 中资企业员工", "date": "2019-08-05", "place": "吉尔吉斯斯坦 · 纳伦州索尔顿萨里", "outcome": "数十名中国工人受伤住院", "summary": "在当地反华抗议情绪升温与牧场污染争议的背景下，数百名村民冲击中资金矿工地与工人发生石块冲突，约20至47名中国工人受伤。", "detail": ["2019年8月5日，吉尔吉斯斯坦纳伦州索尔顿萨里（Solton-Sary）金矿发生大规模冲突，约300至500名当地村民闯入中资矿业公司（Zhong Ji Mining）工地并与中国工人互相投掷石块，扣留部分工程车辆。吉尔吉斯斯坦卫生部通报，冲突初期有19名中国工人和1名当地人在纳伦州立医院住院，随后另有19名中国工人赴比什凯克就医，累计共有47名中国公民在冲突中受伤（含门诊轻伤）。", "多方说法：当地牧民指责矿区开发污染水源与牧场并导致牲畜大量死亡，要求中企撤离；吉国政府随后暂停了该矿企作业；中国驻比什凯克使馆则谴责袭击事件并要求彻查严惩。", "独立媒体指出，该事件直接源于矿业环保与社区补偿争议，但同时发生在2018年底至2019年初比什凯克多次爆发反华集会、当地对中资项目与债务不满加剧的整体氛围之中。本站如实记录其多重诱因。由于缺少专门针对华人的族裔证据，按本站标准列入待观察。"], "legal": "当地无仇恨犯罪专门立法；吉尔吉斯斯坦当局暂停涉事矿区作业并介入调查", "sources": [{"t": "Radio Free Europe / Radio Liberty", "u": "https://www.rferl.org/a/chinese-gold-mining-company-suspends-kyrgyz-operations/30097658.html"}, {"t": "24.kg", "u": "https://24.kg/english/125494__Solton-Sary_conflict_19_more_Chinese_workers_turn_for_medical_help/"}, {"t": "South China Morning Post", "u": "https://www.scmp.com/news/china/article/3021886/kyrgyzstan-halts-work-chinese-gold-mine-after-20-hurt-clashes-over-toxic"}]},
    {"id": "kebbi26", "section": "watch", "label": "watch", "kind": "unnamed", "name": "凯比州公路工地的一名中国公民", "nameAlt": "Sokoto–Badagry 公路项目 · 姓名未公开", "date": "2026-10-08", "place": "尼日利亚 · 凯比州 Maiyama", "outcome": "遇难", "summary": "疑似极端武装分子袭击当地联邦高速公路工地，导致一名中国籍员工与两名担任安保的尼日利亚士兵遇害。", "detail": ["2026年10月8日，尼日利亚西北部凯比州 Maiyama 地方政府区 Gubba 村一处 Sokoto–Badagry 高速公路工地遭到疑似 Lakurawa 武装分子袭击。袭击造成一名中国籍员工及两名担任护卫的尼日利亚士兵当场遇难，另有两名平民受伤。", "凯比州警方表示袭击者从邻近的索科托州潜入，当地随后部署联合安全部队开展清剿并暂停工地施工。", "该事件与尼日利亚西北部的武装叛乱及基础设施安保风险交织，目前暂无证据显示系专门针对华裔的族裔仇恨，按本站标准列入待观察。"], "legal": "武装袭击案件；警方与军方联合追捕，族裔动机暂无证据", "sources": [{"t": "Punch Nigeria", "u": "https://punchng.com/terrorists-kill-two-soldiers-chinese-national-in-kebbi-attack/"}, {"t": "Channels Television", "u": "https://www.channelstv.com/2026/10/08/gunmen-kill-expatriate-two-others-in-kebbi-attack/"}, {"t": "Foundation for Investigative Journalism (FIJ)", "u": "https://fij.ng/article/terrorists-kill-2-military-men-chinese-national-in-reoccurring-attacks-on-federal-highway-construction-site/"}, {"t": "新华社英文网（作为线索）", "u": "https://english.news.cn/20261009/cb2c62a28a5b47788a5e95ce2b800826/c.html"}]},
    {"id": "bauchi26", "section": "watch", "label": "watch", "kind": "person", "name": "王廷建", "nameAlt": "Wang Tingjian · 矿业勘测员", "age": 37, "date": "2026-11-14", "place": "尼日利亚 · 包奇州 Alkaleri", "outcome": "遇难", "summary": "37岁的中国籍矿业勘测员与随行警察在前往矿区作业途中遭遇武装分子伏击，双双不幸身亡。", "detail": ["2026年11月14日下午，受雇于 Zurfi 矿业公司的37岁中国籍矿业勘测员王廷建在尼日利亚包奇州 Alkaleri 地方政府区 Ruga 村附近乘车前往矿区途中，与随行的尼日利亚机动警察督察一同遭遇武装匪徒伏击。", "安保人员与武装分子交火，王廷建在试图奔逃避险时不幸中弹身亡，随行警官亦在交火中遇难。尼日利亚警方与军方随即展开联合搜捕，中国驻尼日利亚使领馆也发出安全提醒。", "事件发生在尼日利亚北部武装匪患和矿区抢劫绑架频发的背景下，目前尚无公开证据证明涉及针对华人的族裔动机，按本站标准列入待观察。"], "legal": "武装伏击致死；当地军警展开追捕，族裔动机暂无公开证据", "sources": [{"t": "Channels Television", "u": "https://www.channelstv.com/2026/11/16/bandits-kill-37-year-old-chinese-miner-police-inspector-in-bauchi/"}, {"t": "Nigerian Tribune", "u": "https://tribuneonlineng.com/bauchi-police-confirm-killing-of-chinese-inspector-by-bandits/"}, {"t": "Zagazola", "u": "https://zagazola.org/index.php/breaking-news/suspected-terrorists-kill-chinese-national-police-inspector-in-ambush-in-bauchi"}, {"t": "新华社英文网（作为线索）", "u": "https://english.news.cn/africa/20261118/70ff17870cb74d559f223967376272d0/c.html"}]},
    {"id": "qinliang26", "section": "main", "label": "yellow", "kind": "person", "name": "梁钦", "nameAlt": "Qin “Angel” Liang / Qin Loiang · 美甲店主", "age": 43, "date": "2026-12-05", "place": "美国 · 纽约曼哈顿下东区", "outcome": "受伤", "summary": "她在自己经营的美甲店里遭到一名女子打砸店铺、高喊“中国人滚出去”，并被揪住头发拖出街头殴打致伤。", "detail": ["2026年12月5日上午，在纽约爆发声援遇害华裔厨师梁杰财的大规模抗议集会数小时前，43岁的福建籍美甲店主梁钦在曼哈顿下东区麦迪逊街的美甲店（Fancy Nails Salon II）内遭到一名女子袭击。嫌疑人进店后持续发表针对华人的歧视言论、高喊“中国人滚出去”，并打砸店内物品、殴打员工，随后揪住梁钦的头发将其拖到店外人行道殴打，致其面部受伤流血。", "一名正前往参加游行的华裔退役海军陆战队员路过并上前制止了施暴，警方随后逮捕了24岁的嫌疑人，初步以袭击与刑事毁坏财物等罪名起诉；梁钦已向警方补充陈述了嫌疑人发表种族歧视言论的经过。", "亚裔美国人基金会（TAAF）、纽约地方议员及民权组织公开呼吁警方将此案作为仇恨犯罪彻查。由于案发仅数日，截至2026年12月9日尚无正式加控仇恨犯罪罪名的公开检方公告，暂列为“有族裔针对证据”。"], "legal": "嫌疑人被捕并被控袭击与刑事毁坏等罪名；社区及民权组织正呼吁以仇恨犯罪调查起诉", "sources": [{"t": "世界日报", "u": "https://www.worldjournal.com/wj/story/121382/9929781?from=wj_catelistnews_index"}, {"t": "香港电台（RTHK / AP）", "u": "https://news.rthk.hk/rthk/en/component/k2/1880840-20261209.htm"}, {"t": "The Asian American Foundation (TAAF)", "u": "https://www.taaf.org/news/taaf-calls-for-hate-crime-probe-after-attack-on-nyc-salon-owner"}, {"t": "CAIR-NY", "u": "https://www.cair-ny.org/news/12/8/26-cair-ny-condemns-anti-asian-assault-on-lower-east-side-nail-salon-owner"}, {"t": "Mothership", "u": "https://mothership.sg/2026/12/nyc-salon-owner-attacked/"}]},
    {"id": "man14th26", "section": "watch", "label": "watch", "kind": "unnamed", "name": "曼哈顿14街地铁站的一位32岁亚裔女性", "nameAlt": "姓名未公开", "age": 32, "date": "2026-12-08", "place": "美国 · 纽约曼哈顿14街地铁站", "outcome": "受伤", "summary": "她在地铁站走下楼梯时，被一名陌生人无故用装有钝器的包袋猛击头面部。案件发生在梁杰财去世数日后，引发社区高度不安。", "detail": ["2026年12月8日上午10时许，一位32岁的亚裔女性在纽约曼哈顿14街近七大道地铁站走下楼梯前往北行2号线站台时，一名背着行李的陌生人默默迎面走来，用装有钝器的包袋击打她的头面部后迅速逃离现场。受害者面部红肿疼痛，在现场拒绝了医疗送医。", "此案发生在纽约华裔厨师梁杰财遇害引发全城抗议与警戒的敏感时期，受到当地华文与英文媒体密切关注。由于袭击者未发表言语且尚在追查中，目前没有公开证据显示存在族裔动机，纽约市警方仍在调查，按本站标准列入待观察。"], "legal": "纽约市警局（NYPD）正在调查；嫌疑人在逃，族裔动机暂未确认", "sources": [{"t": "Hoodline", "u": "https://hoodline.com/2026/12/manhattan-subway-attacker-clubs-woman-with-bag-vanishes-into-14th-street-station/"}, {"t": "The Mirror US", "u": "https://www.themirror.com/news/us-news/commuter-left-frightened-shes-struck-2131453"}, {"t": "美国中文网", "u": "http://www.uschinews.com/static/content/JDHT/MGWX/2026-12-09/1580336974705856512.html"}]}
  ],

  events: {
    atlanta: {
      title: "2021年3月16日 · 亚特兰大",
      detail: [
        "2021年3月16日下午，一名21岁的男子接连闯入乔治亚州的三家按摩店和水疗中心开枪，造成八人遇难。遇难者中有六位是亚裔女性，她们是韩裔和华裔，大多是移民，在服务业辛苦工作。",
        "另外两位遇难者 Delaina Ashley Yaun 和 Paul Andre Michels 同样值得被记住。",
        "嫌疑人否认种族动机。家属、社区和许多研究者认为，这是种族与性别交织的仇恨：三家不同的店，六位亚裔女性。富尔顿县检方依据乔治亚州的仇恨犯罪法，寻求仇恨犯罪加重量刑。",
        "这一天成了 #StopAsianHate 运动的转折点。"
      ],
      legal: "富尔顿县检方寻求仇恨犯罪加重量刑；切罗基县部分罪名已认罪并判处终身监禁",
      photos: [
        { src: "assets/photos/atl-names.jpg", cap: "写着八位遇难者名字的标语" },
        { src: "assets/photos/atl-feng.jpg", cap: "“Daoyou Feng” “Delaina Ashley Yaun”" },
        { src: "assets/photos/atl-candles.jpg", cap: "谭晓洁照片前的烛光" }
      ],
      photoCredit: "2021年3月，纽约联合广场守夜 · 摄影：Andrew Ratto · CC BY 2.0",
      sources: [{ t: "The New York Times", u: "https://www.nytimes.com/2021/03/17/us/atlanta-shooting.html" }, { t: "NPR" }, { t: "CNN" }, { t: "Reuters" }, { t: "乔治亚州检方声明" }]
    },
    zambia: {
      title: "2020年5月24日 · 卢萨卡",
      detail: [
        "2020年5月，三名中国公民在赞比亚首都卢萨卡自己经营的纺织仓库里遇害。",
        "当地警方定性为抢劫杀人，并逮捕了嫌疑人。当时赞比亚因为疫情和债务问题，反华情绪上升；华人社区和多家媒体认为，这起案件与当时的排华气氛有关。",
        "本站按照“有族裔针对证据”收录，并持续寻找更多独立来源。"
      ],
      legal: "以抢劫杀人起诉；族裔动机持续核实",
      sources: [{ t: "CNN" }, { t: "当地报道" }, { t: "中国外交部提醒（作为线索）" }]
    }
  },

  // 时间之河上的标注
  markers: [
    { date: "2020-03-11", text: "世卫组织宣布新冠大流行", level: 0 },
    { date: "2021-03-16", text: "亚特兰大枪击案", level: 1 },
    { date: "2021-05-20", text: "《COVID-19 仇恨犯罪法》签署", level: 2 },
    { date: "2026-11-25", text: "梁杰财遇袭", level: 0, anchor: "right" }
  ],

  // FBI 反亚裔单一偏见事件数（据资料库汇总；需与 FBI 原始年报逐项核对）
  fbi: [
    { year: 2019, value: 158, text: "约158" },
    { year: 2020, value: 279, text: "279" },
    { year: 2021, value: 746, text: "746" },
    { year: 2022, value: 499, text: "499" },
    { year: 2023, value: 407, text: "407" },
    { year: 2024, value: 390, text: "379–402" },
    { year: 2025, value: 339, text: "339" }
  ]
};

/* 图片署名（Wikimedia Commons），由 assets/photos/credits.json 生成 */
window.MEMORIAL.photoCredits = [
 {
  "file": "assets/photos/jacky-bridge.jpg",
  "title": "March for Justice and Public Safety in memory of Jacky Jie Cai Liang in New York City on December 5, 2026 - 030.jpg",
  "author": "Yang Li",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "page": "https://commons.wikimedia.org/wiki/File:March_for_Justice_and_Public_Safety_in_memory_of_Jacky_Jie_Cai_Liang_in_New_York_City_on_December_5,_2026_-_030.jpg"
 },
 {
  "file": "assets/photos/jacky-banner.jpg",
  "title": "March for Justice and Public Safety in memory of Jacky Jie Cai Liang in New York City on December 5, 2026 - 048.jpg",
  "author": "Yang Li",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "page": "https://commons.wikimedia.org/wiki/File:March_for_Justice_and_Public_Safety_in_memory_of_Jacky_Jie_Cai_Liang_in_New_York_City_on_December_5,_2026_-_048.jpg"
 },
 {
  "file": "assets/photos/jacky-crowd.jpg",
  "title": "March for Justice and Public Safety in memory of Jacky Jie Cai Liang in New York City on December 5, 2026 - 016.jpg",
  "author": "Yang Li",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "page": "https://commons.wikimedia.org/wiki/File:March_for_Justice_and_Public_Safety_in_memory_of_Jacky_Jie_Cai_Liang_in_New_York_City_on_December_5,_2026_-_016.jpg"
 },
 {
  "file": "assets/photos/jacky-sign.jpg",
  "title": "March for Justice and Public Safety in memory of Jacky Jie Cai Liang in New York City on December 5, 2026 - 039.jpg",
  "author": "Yang Li",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "page": "https://commons.wikimedia.org/wiki/File:March_for_Justice_and_Public_Safety_in_memory_of_Jacky_Jie_Cai_Liang_in_New_York_City_on_December_5,_2026_-_039.jpg"
 },
 {
  "file": "assets/photos/jacky-flags.jpg",
  "title": "March for Justice and Public Safety in memory of Jacky Jie Cai Liang in New York City on December 5, 2026 - 004.jpg",
  "author": "Yang Li",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "page": "https://commons.wikimedia.org/wiki/File:March_for_Justice_and_Public_Safety_in_memory_of_Jacky_Jie_Cai_Liang_in_New_York_City_on_December_5,_2026_-_004.jpg"
 },
 {
  "file": "assets/photos/vigil-night.jpg",
  "title": "Union Square Vigil (51053177423).jpg",
  "author": "Andrew Ratto from Berkeley, USA",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Union_Square_Vigil_(51053177423).jpg"
 },
 {
  "file": "assets/photos/atl-names.jpg",
  "title": "Union Square Vigil (51053907781).jpg",
  "author": "Andrew Ratto from Berkeley, USA",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Union_Square_Vigil_(51053907781).jpg"
 },
 {
  "file": "assets/photos/atl-feng.jpg",
  "title": "Union Square Vigil (51053985372).jpg",
  "author": "Andrew Ratto from Berkeley, USA",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Union_Square_Vigil_(51053985372).jpg"
 },
 {
  "file": "assets/photos/atl-candles.jpg",
  "title": "Union Square Vigil (51053177773).jpg",
  "author": "Andrew Ratto from Berkeley, USA",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Union_Square_Vigil_(51053177773).jpg"
 },
 {
  "file": "assets/photos/not-virus.jpg",
  "title": "Union Square Vigil (51053902116).jpg",
  "author": "Andrew Ratto from Berkeley, USA",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Union_Square_Vigil_(51053902116).jpg"
 },
 {
  "file": "assets/photos/g-usq-wide.jpg",
  "title": "Union Square Vigil (51053987977).jpg",
  "author": "Andrew Ratto from Berkeley, USA",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Union_Square_Vigil_(51053987977).jpg"
 },
 {
  "file": "assets/photos/g-stop-killing.jpg",
  "title": "Union Square Vigil (51053987062).jpg",
  "author": "Andrew Ratto from Berkeley, USA",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Union_Square_Vigil_(51053987062).jpg"
 },
 {
  "file": "assets/photos/g-racially.jpg",
  "title": "Union Square Vigil (51053989982).jpg",
  "author": "Andrew Ratto from Berkeley, USA",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Union_Square_Vigil_(51053989982).jpg"
 },
 {
  "file": "assets/photos/g-vancouver.jpg",
  "title": "Stop Asian Hate rally @ Art Gallery (51079393203).jpg",
  "author": "GoToVan from Vancouver, Canada",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Stop_Asian_Hate_rally_@_Art_Gallery_(51079393203).jpg"
 },
 {
  "file": "assets/photos/g-america.jpg",
  "title": "Union Square Vigil (51053986262).jpg",
  "author": "Andrew Ratto from Berkeley, USA",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Union_Square_Vigil_(51053986262).jpg"
 },
 {
  "file": "assets/photos/g-korean.jpg",
  "title": "Stop Asian Hate IMG 1997a (51077824967).jpg",
  "author": "Elvert Barnes",
  "license": "CC BY-SA 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Stop_Asian_Hate_IMG_1997a_(51077824967).jpg"
 },
 {
  "file": "assets/photos/g-candles.jpg",
  "title": "Union Square Vigil (51053175533).jpg",
  "author": "Andrew Ratto from Berkeley, USA",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Union_Square_Vigil_(51053175533).jpg"
 }
];
