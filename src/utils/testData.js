// ABO人格密码测试 - 30道题目
// 题目来源于参考网站，分数分配基于 Alpha/Beta/Omega 特质设计

export const testQuestions = [
  {
    id: 1,
    question: "如果你是一个网文作家，你的小说背景会是？",
    options: [
      { text: "古代（从秦到清）", score: { A: 0, B: 1, O: 0 } },
      { text: "未来（科幻时代）", score: { A: 1, B: 0, O: 0 } },
      { text: "当代（都市现实）", score: { A: 0, B: 1, O: 0 } },
      { text: "神话（异能修仙）", score: { A: 1, B: 0, O: 1 } }
    ]
  },
  {
    id: 2,
    question: "你会将你的主角哪方面的技能点点满？",
    options: [
      { text: "智商", score: { A: 1, B: 1, O: 0 } },
      { text: "情商", score: { A: 0, B: 1, O: 1 } },
      { text: "颜值", score: { A: 0, B: 0, O: 1 } },
      { text: "运气", score: { A: 0, B: 1, O: 1 } }
    ]
  },
  {
    id: 3,
    question: "当主角的能力发展到可以吊打当初的反派，你会怎么设定剧情？",
    options: [
      { text: "收服反派当小弟", score: { A: 1, B: 0, O: 0 } },
      { text: "对反派斩草除根", score: { A: 1, B: 0, O: 0 } },
      { text: "对反派小惩大诫", score: { A: 0, B: 1, O: 1 } }
    ]
  },
  {
    id: 4,
    question: "如果要给主角一次开金手指的机会，你会选择以下哪种剧情？",
    options: [
      { text: "遇到高人指点", score: { A: 0, B: 1, O: 1 } },
      { text: "捡到神秘典籍", score: { A: 1, B: 0, O: 0 } },
      { text: "自我领悟顿化", score: { A: 1, B: 0, O: 0 } }
    ]
  },
  {
    id: 5,
    question: "你的主角一定不会做的事是？",
    options: [
      { text: "参与权谋", score: { A: 0, B: 0, O: 1 } },
      { text: "随遇而安", score: { A: 1, B: 0, O: 0 } },
      { text: "专心恋爱", score: { A: 1, B: 0, O: 0 } },
      { text: "升级打怪", score: { A: 0, B: 1, O: 1 } }
    ]
  },
  {
    id: 6,
    question: "你会给你主角设定为哪种性格？",
    options: [
      { text: "霸气强悍", score: { A: 1, B: 0, O: 0 } },
      { text: "机灵活泼", score: { A: 0, B: 1, O: 1 } },
      { text: "腹黑内敛", score: { A: 1, B: 0, O: 0 } },
      { text: "温柔稳重", score: { A: 0, B: 1, O: 1 } }
    ]
  },
  {
    id: 7,
    question: "你会着重描写以下哪项以彰显主角的魅力？",
    options: [
      { text: "思想", score: { A: 1, B: 0, O: 0 } },
      { text: "性格", score: { A: 0, B: 1, O: 1 } },
      { text: "能力", score: { A: 1, B: 0, O: 0 } }
    ]
  },
  {
    id: 8,
    question: "你会选择哪种核心世界观设定？",
    options: [
      { text: "灵气复苏", score: { A: 1, B: 0, O: 0 } },
      { text: "星际殖民", score: { A: 1, B: 0, O: 0 } },
      { text: "平行时空", score: { A: 0, B: 1, O: 0 } },
      { text: "江湖武侠", score: { A: 0, B: 0, O: 1 } }
    ]
  },
  {
    id: 9,
    question: "你会给主角安排哪种初始身份？",
    options: [
      { text: "底层草根", score: { A: 0, B: 0, O: 1 } },
      { text: "名门子弟", score: { A: 1, B: 0, O: 0 } },
      { text: "重生者", score: { A: 1, B: 0, O: 0 } },
      { text: "穿越者", score: { A: 0, B: 1, O: 0 } }
    ]
  },
  {
    id: 10,
    question: "主角的核心成长驱动力是？",
    options: [
      { text: "复仇雪恨", score: { A: 1, B: 0, O: 0 } },
      { text: "守护亲友", score: { A: 0, B: 0, O: 1 } },
      { text: "追求大道", score: { A: 1, B: 0, O: 0 } },
      { text: "探索真相", score: { A: 0, B: 1, O: 0 } }
    ]
  },
  {
    id: 11,
    question: "你会着重刻画哪种类型的配角？",
    options: [
      { text: "忠心跟班", score: { A: 1, B: 0, O: 0 } },
      { text: "红颜知己", score: { A: 0, B: 0, O: 1 } },
      { text: "宿敌对手", score: { A: 1, B: 0, O: 0 } },
      { text: "引路人", score: { A: 0, B: 1, O: 1 } }
    ]
  },
  {
    id: 12,
    question: "故事的核心冲突类型是？",
    options: [
      { text: "正邪对抗", score: { A: 1, B: 0, O: 0 } },
      { text: "种族纷争", score: { A: 1, B: 0, O: 0 } },
      { text: "势力博弈", score: { A: 0, B: 1, O: 0 } },
      { text: "个人恩怨", score: { A: 0, B: 0, O: 1 } }
    ]
  },
  {
    id: 13,
    question: "你会在剧情中加入哪种程度的悬疑元素？",
    options: [
      { text: "全程贯穿", score: { A: 1, B: 0, O: 0 } },
      { text: "阶段性加入", score: { A: 0, B: 1, O: 0 } },
      { text: "少量点缀", score: { A: 0, B: 0, O: 1 } },
      { text: "完全不加入", score: { A: 0, B: 0, O: 1 } }
    ]
  },
  {
    id: 14,
    question: "主角获得的金手指更偏向于？",
    options: [
      { text: "随身空间", score: { A: 0, B: 1, O: 1 } },
      { text: "系统辅助", score: { A: 0, B: 1, O: 0 } },
      { text: "血脉传承", score: { A: 1, B: 0, O: 0 } },
      { text: "神器傍身", score: { A: 1, B: 0, O: 0 } }
    ]
  },
  {
    id: 15,
    question: "你会设定主角有几个主要情感羁绊对象？",
    options: [
      { text: "1个（专一）", score: { A: 0, B: 0, O: 1 } },
      { text: "2-3个（多角）", score: { A: 0, B: 1, O: 0 } },
      { text: "多个（后宫）", score: { A: 1, B: 0, O: 0 } },
      { text: "0个（无感情线）", score: { A: 1, B: 0, O: 0 } }
    ]
  },
  {
    id: 16,
    question: "故事的节奏你会偏向于？",
    options: [
      { text: "快节奏爽文", score: { A: 1, B: 0, O: 0 } },
      { text: "慢热铺垫", score: { A: 0, B: 0, O: 1 } },
      { text: "张弛有度", score: { A: 0, B: 1, O: 0 } },
      { text: "侧重日常", score: { A: 0, B: 0, O: 1 } }
    ]
  },
  {
    id: 17,
    question: "你会给反派设定哪种背景？",
    options: [
      { text: "天生邪恶", score: { A: 1, B: 0, O: 0 } },
      { text: "被逼黑化", score: { A: 0, B: 0, O: 1 } },
      { text: "立场对立", score: { A: 0, B: 1, O: 0 } },
      { text: "误会缠身", score: { A: 0, B: 0, O: 1 } }
    ]
  },
  {
    id: 18,
    question: "主角在成长过程中是否会经历重大挫折？",
    options: [
      { text: "多次重大挫折", score: { A: 1, B: 0, O: 0 } },
      { text: "一次关键挫折", score: { A: 0, B: 1, O: 0 } },
      { text: "小挫折不断", score: { A: 0, B: 0, O: 1 } },
      { text: "几乎无挫折", score: { A: 1, B: 0, O: 0 } }
    ]
  },
  {
    id: 19,
    question: "你会选择哪种地域范围作为故事主要舞台？",
    options: [
      { text: "单一大陆", score: { A: 0, B: 0, O: 1 } },
      { text: "多个位面", score: { A: 1, B: 0, O: 0 } },
      { text: "全球范围", score: { A: 0, B: 1, O: 0 } },
      { text: "宇宙星际", score: { A: 1, B: 0, O: 0 } }
    ]
  },
  {
    id: 20,
    question: "故事中的力量体系你会偏向于？",
    options: [
      { text: "等级明确", score: { A: 1, B: 0, O: 0 } },
      { text: "模糊设定", score: { A: 0, B: 1, O: 1 } },
      { text: "天赋决定", score: { A: 1, B: 0, O: 0 } },
      { text: "后天努力主导", score: { A: 0, B: 0, O: 1 } }
    ]
  },
  {
    id: 21,
    question: "你会在文中加入哪种类型的生活元素？",
    options: [
      { text: "美食烹饪", score: { A: 0, B: 0, O: 1 } },
      { text: "修炼日常", score: { A: 1, B: 0, O: 0 } },
      { text: "商业经营", score: { A: 0, B: 1, O: 0 } },
      { text: "人际交往", score: { A: 0, B: 1, O: 1 } }
    ]
  },
  {
    id: 22,
    question: "当主角面临道义与利益的抉择时，你会设定他？",
    options: [
      { text: "坚守道义", score: { A: 0, B: 0, O: 1 } },
      { text: "优先利益", score: { A: 1, B: 0, O: 0 } },
      { text: "权衡兼顾", score: { A: 0, B: 1, O: 0 } },
      { text: "视情况而定", score: { A: 0, B: 1, O: 0 } }
    ]
  },
  {
    id: 23,
    question: "你会给故事设定哪种结局走向？",
    options: [
      { text: "圆满结局", score: { A: 0, B: 0, O: 1 } },
      { text: "遗憾结局", score: { A: 0, B: 1, O: 0 } },
      { text: "开放式结局", score: { A: 0, B: 1, O: 0 } },
      { text: "悲剧结局", score: { A: 1, B: 0, O: 0 } }
    ]
  },
  {
    id: 24,
    question: "主角是否会组建属于自己的势力？",
    options: [
      { text: "会，成为一方霸主", score: { A: 1, B: 0, O: 0 } },
      { text: "会，小型核心团队", score: { A: 0, B: 1, O: 0 } },
      { text: "不会，独来独往", score: { A: 1, B: 0, O: 0 } },
      { text: "随缘，不刻意组建", score: { A: 0, B: 0, O: 1 } }
    ]
  },
  {
    id: 25,
    question: "你会引用哪种传统文化元素融入剧情？",
    options: [
      { text: "五行八卦", score: { A: 1, B: 0, O: 0 } },
      { text: "诗词歌赋", score: { A: 0, B: 0, O: 1 } },
      { text: "传统节日", score: { A: 0, B: 0, O: 1 } },
      { text: "中医中药", score: { A: 0, B: 1, O: 0 } }
    ]
  },
  {
    id: 26,
    question: "故事中是否会出现非人生物角色？",
    options: [
      { text: "大量出现", score: { A: 1, B: 0, O: 0 } },
      { text: "少量关键角色", score: { A: 0, B: 1, O: 0 } },
      { text: "仅作为背景存在", score: { A: 0, B: 0, O: 1 } },
      { text: "完全不出现", score: { A: 0, B: 0, O: 1 } }
    ]
  },
  {
    id: 27,
    question: "你会设定主角的成长速度为？",
    options: [
      { text: "飞速成长", score: { A: 1, B: 0, O: 0 } },
      { text: "稳步提升", score: { A: 0, B: 1, O: 0 } },
      { text: "前期缓慢后期加速", score: { A: 0, B: 0, O: 1 } },
      { text: "时快时慢有起伏", score: { A: 0, B: 1, O: 1 } }
    ]
  },
  {
    id: 28,
    question: "当主角与亲友产生矛盾时，你会怎么写？",
    options: [
      { text: "误会解除重归于好", score: { A: 0, B: 0, O: 1 } },
      { text: "坚持立场分道扬镳", score: { A: 1, B: 0, O: 0 } },
      { text: "暂时疏远后续和解", score: { A: 0, B: 1, O: 0 } },
      { text: "亲友黑化成为敌人", score: { A: 1, B: 0, O: 0 } }
    ]
  },
  {
    id: 29,
    question: "你创作的网文主要面向哪个读者群体？",
    options: [
      { text: "青少年", score: { A: 0, B: 0, O: 1 } },
      { text: "年轻成年人", score: { A: 0, B: 1, O: 0 } },
      { text: "中年读者", score: { A: 1, B: 0, O: 0 } },
      { text: "无特定群体", score: { A: 0, B: 1, O: 0 } }
    ]
  },
  {
    id: 30,
    question: "你的性别是？",
    options: [
      { text: "男生", score: { A: 1, B: 0, O: 0 } },
      { text: "女生", score: { A: 0, B: 0, O: 1 } }
    ]
  }
];

export const aboTypes = {
  Alpha: {
    name: "男·女Alpha",
    shortName: "Alpha",
    pheromone: "灰烬味",
    slogan: "孤高自守 锐不可当 心有丘壑",
    description: "你是拥有女性Alpha特质的男性，信息素如灰烬般，带着燃烧过后的冷淡与孤傲，看似沉寂却暗藏力量。",
    detailedDesc: "在情感中，你有着极强的自尊心与独立意识。只不依附他人，如同灰烬般，哪怕经历过燃烧与毁灭，也能保持自己的淡然。你不懂长衣表达温情，言语深沉而克制。脸表表面上容易冷淡威，但内心深处却有着坚韧的坚守。一旦认定某个人，便会贞忠所存守护。在竞争与克争中，你是天生的强者，你有着敏锐的洞察力与果断的决策力。如同灰烬般，随风逐足却中春寻找生机，但不盲攻击，即有不容小嗅的实力，总能在关键时刻一放优大，用结果证明自己的价值。你的信息素带着冷酷寡淡的感觉，但容易夺人，让有夺致命的吸引力，吸引着那些能够欧赏冷效治中之美的人。他们，终将渐渐破，他也终将谢幕。",
    traits: ["孤高", "果断", "领导力强", "冷静", "独立"],
    idealMatch: "Omega",
    color: "from-pink-500 to-rose-600",
    icon: "swords"
  },
  Beta: {
    name: "中性Beta",
    shortName: "Beta",
    pheromone: "森林味",
    slogan: "稳重可靠 温和包容 平衡之道",
    description: "你是拥有Beta特质的人格，信息素如森林般，带着自然的气息与平和的力量。",
    detailedDesc: "在情感中，你有着极强的共情能力与包容心。你善于倾听，能够理解他人的感受，给予温暖的陪伴。你的存在如同森林一般，为周围的人提供庇护。你不追求成为焦点，但你的稳定与可靠让人信赖。在团队中，你是不可或缺的润滑剂，能够调和各方关系，创造和谐的氛围。你的信息素温和而持久，让人感到安心与舒适。",
    traits: ["温和", "可靠", "善解人意", "适应力强", "理性"],
    idealMatch: "Alpha 或 Omega",
    color: "from-green-500 to-emerald-600",
    icon: "leaf"
  },
  Omega: {
    name: "纯粹Omega",
    shortName: "Omega",
    pheromone: "蜜桃味",
    slogan: "柔韧温婉 坚韧内心 绽放光芒",
    description: "你是拥有Omega特质的人格，信息素如蜜桃般，甜美而充满吸引力，外表柔和却内心坚强。",
    detailedDesc: "在情感中，你有着细腻的感知能力与丰富的情感世界。你善于表达爱意，能够给予他人温暖与关怀。虽然外表看似柔弱，但内心却有着不可小觑的韧性。面对困难时，你能够以柔克刚，用智慧化解危机。你的存在如同春日暖阳，给周围的人带来希望与活力。你的信息素甜美诱人，让人不自觉地想要靠近与保护。",
    traits: ["温柔", "善良", "坚韧", "敏感", "有亲和力"],
    idealMatch: "Alpha",
    color: "from-purple-500 to-pink-500",
    icon: "heart"
  },
  // 保留旧的 A/B/O 键名作为别名，确保向后兼容
  A: {
    name: "男·女Alpha",
    shortName: "Alpha",
    pheromone: "灰烬味",
    slogan: "孤高自守 锐不可当 心有丘壑",
    description: "你是拥有女性Alpha特质的男性，信息素如灰烬般，带着燃烧过后的冷淡与孤傲，看似沉寂却暗藏力量。",
    detailedDesc: "在情感中，你有着极强的自尊心与独立意识。只不依附他人，如同灰烬般，哪怕经历过燃烧与毁灭，也能保持自己的淡然。你不懂长衣表达温情，言语深沉而克制。脸表表面上容易冷淡威，但内心深处却有着坚韧的坚守。一旦认定某个人，便会贞忠所存守护。在竞争与克争中，你是天生的强者，你有着敏锐的洞察力与果断的决策力。如同灰烬般，随风逐足却中春寻找生机，但不盲攻击，即有不容小嗅的实力，总能在关键时刻一放优大，用结果证明自己的价值。你的信息素带着冷酷寡淡的感觉，但容易夺人，让有夺致命的吸引力，吸引着那些能够欧赏冷效治中之美的人。他们，终将渐渐破，他也终将谢幕。",
    traits: ["孤高", "果断", "领导力强", "冷静", "独立"],
    idealMatch: "Omega",
    color: "from-pink-500 to-rose-600",
    icon: "swords"
  },
  B: {
    name: "中性Beta",
    shortName: "Beta",
    pheromone: "森林味",
    slogan: "稳重可靠 温和包容 平衡之道",
    description: "你是拥有Beta特质的人格，信息素如森林般，带着自然的气息与平和的力量。",
    detailedDesc: "在情感中，你有着极强的共情能力与包容心。你善于倾听，能够理解他人的感受，给予温暖的陪伴。你的存在如同森林一般，为周围的人提供庇护。你不追求成为焦点，但你的稳定与可靠让人信赖。在团队中，你是不可或缺的润滑剂，能够调和各方关系，创造和谐的氛围。你的信息素温和而持久，让人感到安心与舒适。",
    traits: ["温和", "可靠", "善解人意", "适应力强", "理性"],
    idealMatch: "Alpha 或 Omega",
    color: "from-green-500 to-emerald-600",
    icon: "leaf"
  },
  O: {
    name: "纯粹Omega",
    shortName: "Omega",
    pheromone: "蜜桃味",
    slogan: "柔韧温婉 坚韧内心 绽放光芒",
    description: "你是拥有Omega特质的人格，信息素如蜜桃般，甜美而充满吸引力，外表柔和却内心坚强。",
    detailedDesc: "在情感中，你有着细腻的感知能力与丰富的情感世界。你善于表达爱意，能够给予他人温暖与关怀。虽然外表看似柔弱，但内心却有着不可小觑的韧性。面对困难时，你能够以柔克刚，用智慧化解危机。你的存在如同春日暖阳，给周围的人带来希望与活力。你的信息素甜美诱人，让人不自觉地想要靠近与保护。",
    traits: ["温柔", "善良", "坚韧", "敏感", "有亲和力"],
    idealMatch: "Alpha",
    color: "from-purple-500 to-pink-500",
    icon: "heart"
  }
};
