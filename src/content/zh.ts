// 网站的简体中文版文案。改文字请改这里，不要改组件。
//
// 这一版不是英文版的翻译。英文版写给本地业主，讲的是房子的年代、外墙和工艺；
// 中文版写给悉尼的华人业主，讲的是他们真正会问的事：师傅会不会讲中文、是不是
// 本人来做、会不会中途加价、家里有小孩味道大不大、卖房前来不来得及。
//
// 几个刻意的写法：
// - 该用英文的地方就用英文（strata、auction、settlement、agent、quote），
//   区名也一样。悉尼华人平时讲话就是这样夹着说的，硬翻成「业主立案法团」
//   反而没人看得懂。例外是 Chatswood 745、Eastwood 145 这类数字叫法。
// - 品牌写中文名：多乐士（Dulux）。华人认这个牌子。
// - 不吹别人不好，只讲自己怎么做——老板的要求。
import type { Copy } from './types';

/**
 * 拼接地名和中文词。汉字之间不留空格，但拉丁字母和汉字之间留一个
 * （「Roseville 油漆工」），这是中文排版的通行做法，也让英文地名不至于
 * 和汉字挤在一起。
 */
// 半角右括号 ) 和字母数字后面要空格；全角右括号）后面不要——「（745）油漆工」
// 本来就是贴着写的。
const j = (a: string, b: string): string => (/[A-Za-z0-9)\]]$/.test(a) ? `${a} ${b}` : `${a}${b}`);

/**
 * 地名的写法。区名一律用英文——本地华人讲地址、搜 Google 用的都是英文名。
 * 只有数字别名会加上去：「Chatswood（745）」「Eastwood（145）」，
 * 这两个是社区里实际在用、也实际会被搜的叫法。没有别名就只剩英文名。
 */
const place = (name: string, englishName: string, alias?: string): string => {
  const base = name === englishName ? name : `${name} ${englishName}`;
  return alias ? `${base}（${alias}）` : base;
};

export const ZH: Copy = {
  nav: {
    services: '服务项目',
    process: '怎么合作',
    gallery: '工程案例',
    testimonials: '客户评价',
    faq: '常见问题',
    quoteCta: '免费报价',
    toggleMenu: '打开菜单',
    switchLanguage: 'Switch to English · 切换到英文',
  },

  splash: {
    slogan: '以精准为指引。',
    cta: '获取免费报价',
    scrollDown: '向下滚动',
  },

  hero: {
    badge: '悉尼华人油漆师傅 · 中文沟通',
    titleLead: '刷墙这件事，',
    titleAccent: '底子决定几年后的样子',
    subtitle:
      '悉尼住宅与商业油漆粉刷。老板亲自上手，不转手给别人；用多乐士（Dulux）产品，打磨配除尘设备；报价白纸黑字，开工前讲清楚，不会做到一半加价。中英文沟通都没问题。',
    ctaPrimary: '获取免费报价',
    ctaSecondary: '看服务项目',
    trust: ['五年工艺保修', '老板亲自做，不转包', '中英文沟通'],
    warrantyTitle: '五年工艺保修',
    warrantySub: '写进报价单，不是口头讲讲',
    imageAlt: 'Polaris Painting & Decorating 油漆工程案例',
  },

  services: {
    label: '服务项目',
    titleLine1: '从一个房间到整栋楼',
    titleLine2: '该做的工序一道不少',
    subtitle: '自住、投资房、店铺、公寓楼，做法不一样，但底层功夫是一样的。',
    quoteLink: '问价格',
    items: [
      {
        title: '住宅油漆粉刷',
        description:
          '独立屋、联排、公寓的室内外粉刷。装修完的收尾、卖房前刷新、租客搬走后翻新，都是我们做得最多的活。收工现场清理干净，不留漆渍。',
        features: ['室内与外墙', '卖房前 / 换租客翻新', '免费配色咨询'],
      },
      {
        title: '商业场所油漆',
        description:
          '店铺、办公室、诊所。可以晚上或周末进场，白天你照常营业。施工区域分段围好，不影响客人进出。',
        features: ['可夜间 / 周末施工', '分段施工不停业', '品牌色精准调配'],
      },
      {
        title: '公寓楼与 strata 物业',
        description:
          '公共区域、走廊、外立面的整体翻新。住户通知、业委会（body corporate）沟通、分楼层排期，这些琐事可以交给我们一起办。',
        features: ['公共区域与走廊', '外立面翻新', '分阶段排期'],
      },
      {
        title: '屋顶翻新喷漆',
        description:
          '瓦片顶和铁皮顶都做。高压清洗、破损修补、底漆、保护涂层一套下来，屋顶能多撑好些年，房子从街上看也精神。',
        features: ['瓦顶与铁皮顶', '高压清洗与修补', '保护性涂层'],
      },
      {
        title: '车库粉刷',
        description:
          '墙面、车库门、收边的耐磨涂装。车库是最容易磕碰的地方，用的产品和室内不一样，这点我们会跟你讲清楚。',
        features: ['墙面与收边', '车库门涂装', '耐磨涂层'],
      },
      {
        title: '不确定要做什么？',
        description:
          '把情况和照片发过来，我们老实告诉你这活该不该做、值不值得做、我们做不做得了。不收费，也不会硬推销。',
        features: ['免费咨询', '实话实说', '不勉强'],
      },
    ],
  },

  process: {
    label: '怎么合作',
    title: '四步，每一步你都清楚',
    subtitle: '从第一通电话到最后验收，价格和工期不会半路变样。',
    steps: [
      {
        title: '先聊几句',
        description:
          '电话或者在线留言都行，讲一下哪里要刷、什么房型、大概什么时候想做。中文讲就可以。我们一个工作日内回复。',
      },
      {
        title: '上门看现场',
        description:
          '时间你定。我们过来看墙面到底什么状况、要先做哪些修补，顺便可以聊颜色。看现场不收费。',
      },
      {
        title: '书面报价',
        description:
          '一份写清楚的报价单：哪些区域、做哪几道工序、用什么产品、大概几天。价格是整包价，底层处理本来就算在里面，不会另外加。',
      },
      {
        title: '进场施工',
        description:
          '按约定的日子进场。地板、家具、花园先保护好，每天收工前整理现场。做完一起验收，你点头才算完。',
      },
    ],
  },

  gallery: {
    label: '工程案例',
    title: '近期项目',
    subtitle: '自己做的活，自己拍的照片。',
    projects: ['住宅外墙', '住宅室内', '商业外墙', '商业室内', '屋顶喷漆'],
  },

  testimonials: {
    label: '客户评价',
    title: '客户怎么说',
    subtitle: '悉尼的业主和商家，把房子交给我们。',
    translatedNote: '以下是 Google 上的真实评价，客户写什么就是什么，原文照登，没有翻译也没有改动。',
    source: 'Google 评价',
    viewOnGoogle: '在 Google 上看全部评价',
    ratingSummary: (rating: number, count: number) => `Google 评价 ${rating} 分（满分 5 分），共 ${count} 条`,
    starsLabel: (rating: number) => `5 分里的 ${rating} 分`,
  },

  quoteCta: {
    label: '准备开工了？',
    titleLine1: '先拿一份报价',
    titleLine2: '不急着定',
    desc:
      '把工程情况告诉我们，一个工作日内回复，约时间上门看，然后给你一份写清楚的书面报价。看现场和报价都免费，拿了报价再慢慢比较也没关系。',
    benefits: [
      '整包价，底层处理算在里面',
      '开工前讲清楚，不会中途加价',
      '五年工艺保修，写进报价单',
      '多乐士（Dulux）产品，打磨配除尘',
    ],
    mainTitle: '在线填写，两分钟',
    mainSub: '写一下哪里要刷、什么房型，我们约时间上门看。',
    or: '或者',
    callTitle: '直接打 0403 764 216',
    callSub: '讲中文就行，电话里先问清楚也可以。',
  },

  faq: {
    label: '常见问题',
    title: '大家最常问的',
    subtitle: '这些是华人客户问得最多的几个问题。还有别的想问，直接打电话或者留言。',
    cta: '来电或获取报价',
    items: [
      {
        q: '可以全程讲中文吗？',
        a: '可以。老板 Hao 本人中英文都讲，不是找人翻译。配色、墙面要怎么处理、报价里每一项是什么意思，都能用中文跟你讲明白。报价单可以中文讲一遍、英文给一份，你拿给家里人或者 agent 看都方便。',
      },
      {
        q: '是你们自己做，还是转包给别人？',
        a: '自己做。从上门看现场、报价到施工收尾，都是老板本人在。不会谈的时候是一个人，开工来的是另一批不认识的人。',
      },
      {
        q: '报价包含哪些？会不会做到一半说要加钱？',
        a: '报价是整包价，墙面该做的底层处理本来就算在里面，不会另外跟你收。报价单上会写清楚哪些区域、做哪几道工序。如果拆开或者铲开之后发现里面的问题跟看现场时不一样（比如木头烂了、墙里有渗水），我们会先停下来告诉你、商量怎么办，不会闷头做完再跟你报一个新价钱。',
      },
      {
        q: '卖房前想重新刷一遍，来得及吗？',
        a: '把 auction 或者 settlement 的日期告诉我们，我们照这个倒排时间，能不能做到会直接讲，做不到就说做不到，不会先把单接下来再拖你。卖房前最划算的通常不是全屋重刷，而是把看房时最显眼的几处做好——这个可以上门看完再跟你聊。',
      },
      {
        q: '家里有小孩和老人，味道大不大？灰多不多？',
        a: '打磨这一步用的是配除尘设备的机器，灰会直接吸走，不会满屋子飘。油漆方面，多乐士有低气味的产品线，家里有小孩、孕妇或者老人的话可以选这一类，开工前跟我们讲一声就行。施工期间哪几个房间不能进、什么时候可以进，我们也会提前讲清楚。',
      },
      {
        q: '用什么漆？可以用我指定的牌子吗？',
        a: '主要用多乐士（Dulux）的产品，底漆和面漆按厂家说明书的要求来刷，该等的干燥时间不会省。你如果有指定的牌子或者色号，也可以用你的，报价的时候讲一声就行。',
      },
      {
        q: '公寓楼 strata 的公共区域怎么安排？',
        a: '整套流程可以交给我们协调：贴住户通知、跟业委会（body corporate）或者物业经理对接、分楼层排期、保护电梯和走廊、安排安全通行。业委会那边需要的文件和排期表，我们也可以一起准备。',
      },
      {
        q: '老房子墙面开裂、发霉，能处理吗？',
        a: '能，但要先搞清楚原因。单纯的墙面裂缝和石膏脱落可以修补；如果是渗水或者屋顶漏导致的霉，光刷漆没用，过几个月还会长出来——这种情况我们会告诉你要先把水的问题解决掉。上门看的时候会讲明白是哪一种。',
      },
      {
        q: '保修怎么算？',
        a: '五年工艺保修，写在报价单上。如果是我们施工的原因导致起皮、脱落（比如底层没处理到位），我们回来免费返工。墙体结构、渗水、房子本身沉降造成的问题不在这个范围内，这点开工前就会讲清楚，不会事后才说。',
      },
      {
        q: '你们在哪些区做？',
        a: '我们在 Macquarie Park，主要做周边：Ryde、North Ryde、Eastwood（145）、Epping、Beecroft、Pennant Hills、Chatswood（745）、Lane Cove、Hunters Hill，以及上北岸从 Roseville 到 Wahroonga 一带。更远的也可以问，接不接得了会直接答复你。',
      },
    ],
  },

  footer: {
    tagline: '住宅与商业油漆粉刷',
    description:
      '悉尼华人油漆师傅，做住宅、商铺和公寓楼 strata 物业。2024 年成立，人在 Macquarie Park，主要接北岸和 Ryde 一带的活。中英文沟通都可以。',
    hours: '周一至周五：早上 7 点 – 下午 5 点',
    location: 'Macquarie Park, NSW',
    servicesHeading: '服务项目',
    areasHeading: '服务区域',
    quickLinksHeading: '快速链接',
    allAreas: '看全部区域',
    quickLinks: {
      services: '服务项目',
      process: '怎么合作',
      gallery: '工程案例',
      testimonials: '客户评价',
      faq: '常见问题',
      quote: '免费报价',
    },
    rights: '版权所有。',
    abn: '2024 年起服务悉尼',
  },

  request: {
    metaTitle: '免费油漆报价｜悉尼华人油漆师傅｜Polaris Painting',
    thanksTitle: '已收到，稍后联系你｜Polaris Painting',
    label: '免费，不用先定下来',
    title: '拿一份免费报价',
    lead:
      '简单写几句就行，我们一个工作日内回复你，约时间上门看，然后给你一份写清楚的书面报价。看现场和报价都免费，拿了再慢慢比较也没关系。中文填写就可以。',
    fields: {
      name: '怎么称呼',
      namePlaceholder: '张先生 / 李女士',
      phone: '联系电话',
      phonePlaceholder: '0400 000 000',
      email: '电子邮箱',
      emailPlaceholder: 'jane@example.com',
      suburb: '哪个区（Suburb）',
      suburbPlaceholder: 'Chatswood / 745',
      service: '要刷什么？',
      property: '房型',
      choose: '请选择…',
      timing: '大概什么时候想做？',
      message: '讲一下情况',
      messagePlaceholder:
        '哪几个房间或者哪一面墙、室内还是室外、天花板和门要不要一起、有没有裂缝或者发霉、颜色有没有想法、有没有要赶的日期（auction、settlement、租客进场）…',
    },
    services: ['住宅油漆粉刷', '商业场所油漆', '公寓楼与 strata 物业', '屋顶翻新喷漆', '车库粉刷', '还没想好'],
    property: ['独立屋 House', '联排 Townhouse', '公寓 Apartment / Unit', '商业场所', '公寓楼 Strata'],
    timing: ['越快越好', '一个月内', '1 至 3 个月内', '先问个价'],
    submit: '提交，拿免费报价',
    submitting: '提交中…',
    fine: '你的联系方式只用来回复这次询价，不会拿去做别的，也不会给第三方。',
    error: '提交没成功，请再试一次，或者直接打 0403 764 216。',
    botLabel: '请勿填写：',
    successTitle: '收到了！',
    successTitleNamed: (first: string) => `${first}，收到了！`,
    successBody: '我们会在一个工作日内联系你，约时间上门看现场。如果赶时间，直接打 0403 764 216 更快。',
    successBack: '返回首页',
    nextHeading: '接下来会怎样',
    nextBold: ['我们先联系你', '上门看现场', '给你书面报价'],
    next: [
      '，一个工作日内，电话或者邮件。',
      '，时间你定，顺便可以聊颜色，不收费。',
      '，哪些区域、做哪几道工序都写清楚，整包价。',
    ],
    points: ['五年工艺保修', '配色咨询免费', '老板亲自做'],
    callHeading: '想直接问？',
  },

  area: {
    promisesHeading: '每个工程都一样',
    promises: [
      { title: '五年工艺保修', text: '写在报价单上，不是口头讲讲。' },
      { title: '老板亲自做', text: '跟你谈的人，就是动手干活的人。' },
      { title: '整包书面报价', text: '底层处理算在里面，不中途加价。' },
      { title: '配色免费聊', text: '上门的时候一起看，不另外收费。' },
    ],
    nearbyHeading: '附近区域',
    allAreas: '全部区域',
    placeLabel: place,
    askTitle: (place: string) => `${j('在', place)}要刷墙？`,
    askBody: '把情况讲一下，我们上门看完给你一份书面报价。免费，拿了也不用急着定。',
    askQuote: '拿免费报价',
    listCrumb: '人在 Macquarie Park',
    listTitle: '我们做的区域',
    listLead:
      '我们就住在 Macquarie Park，主要接周边的活：Ryde 一带、上北岸和下北岸、还有 Epping 和 Hills 方向。点进你所在的区，看看我们在那边都做些什么。',
    listElse: '没看到你那个区？更远的也接，直接问一句就行，接不接得了会老实答复你。',
    listAskPlace: '你那边',
    crumb: '服务区域',
    suburbTitle: (name: string, englishName: string, alias?: string) =>
      j(place(name, englishName, alias), '油漆工'),
    homesHeading: (name: string) => `${j(name, '是什么样的房子')}`,
    approachHeading: '我们怎么做',
    focusHeading: (name: string) => `${j(j('在', name), '做得最多的')}`,
    nearbyLink: (name: string) => j(name, '油漆工'),
    getQuote: '拿免费报价',
    regions: {
      Ryde: 'Ryde 一带',
      'Upper North Shore': '上北岸 Upper North Shore',
      'Lower North Shore': '下北岸 Lower North Shore',
      'Hills and Epping': 'Epping 与 Hills 一带',
    },
  },

  meta: {
    homeTitle: '悉尼华人油漆师傅｜住宅商业粉刷｜Polaris Painting & Decorating',
    homeDescription:
      '悉尼华人油漆师傅，中文沟通。老板亲自做不转包，多乐士产品，五年工艺保修，整包报价不中途加价。人在 Macquarie Park，做 Chatswood 745、Eastwood 145、Epping、上北岸一带。',
    areasTitle: 'Macquarie Park 附近油漆工｜Chatswood 745、Eastwood 145、上北岸｜Polaris Painting',
    areasDescription:
      '做 Ryde、北岸与 Epping 一带的住宅、公寓和 strata 物业粉刷，中文沟通。免费上门看现场，整包书面报价，五年工艺保修。',
    quoteTitle: '免费油漆报价｜悉尼中文油漆师傅｜Polaris Painting',
    quoteDescription:
      '在悉尼拿一份免费油漆报价。中文填写就行，一个工作日内回复，上门看现场免费，报价写清楚每个区域和工序，整包价不中途加价。',
    suburbTitle: (name: string, englishName: string, alias?: string) =>
      `${j(place(name, englishName, alias), '油漆工')}｜住宅与公寓粉刷｜中文沟通`,
    suburbDescription: (summary: string) => `${summary}免费上门看现场，整包书面报价，五年工艺保修。`,
    businessDescription:
      '悉尼华人油漆师傅，做住宅、商铺和公寓楼 strata 物业粉刷，中英文沟通。2024 年成立，人在 Macquarie Park，服务 Ryde、北岸、Epping 与 Hills 一带。多乐士产品，五年工艺保修。',
  },

  langBanner: {
    text: 'Also available in English',
    action: 'View in English',
    dismiss: '关闭',
  },
};
