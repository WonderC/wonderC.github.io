/* 一平米 — 文章数据源（唯一事实来源）
 * ============================================================
 * 新增一篇文章的步骤：
 *   1. 在 columns/ 目录下新建文章的 .html 文件
 *   2. 在下方数组追加一条记录（slug 就是文件名，不含 .html）
 *   3. 首页「精选 / 最新」和专栏页会自动更新，无需再改 HTML
 *
 * 字段说明：
 *   slug      文件名（不含 .html），路径固定为 columns/<slug>.html
 *   title     文章标题
 *   cat       分类 id：mind / action / emotion / body / relation / direction
 *   catLabel  分类显示名
 *   tagClass  标签样式：direction 用 'tag-clay'，其余留空
 *   excerpt   列表摘要
 *   date      发布日期 YYYY-MM-DD（「最新」按此字段倒序）
 *   read      阅读时长（分钟）
 *   featured  是否进入首页「精选」（建议最多 3 篇）
 * ============================================================
 */
window.YPM_POSTS = [
  {
    slug: 'direction-in-fog',
    title: '迷茫不是你的问题，但没有坐标会是',
    cat: 'direction', catLabel: '方向与决策', tagClass: 'tag-clay',
    excerpt: '盘点真实的自己、看清现实约束、用小步验证代替空想。建立属于你的决策坐标系。',
    date: '2026-09-18', read: 12, featured: true
  },
  {
    slug: 'anti-comparison',
    title: '把比较关掉：注意力是最贵的资源',
    cat: 'mind', catLabel: '一平米思维', tagClass: '',
    excerpt: '比较是偷走注意力的隐形税。看清它的机制，把注意力收回自己的一平米。',
    date: '2026-09-12', read: 8, featured: true
  },
  {
    slug: 'micro-habits',
    title: '从整理桌面开始：最小可行的行动',
    cat: 'action', catLabel: '一平米行动', tagClass: '',
    excerpt: '改变不必从宏大决心开始。一个可控的小动作，就是一平米的起点。',
    date: '2026-09-05', read: 9, featured: true
  },
  {
    slug: 'emotion-space',
    title: '守住情绪的一平米',
    cat: 'emotion', catLabel: '守住情绪', tagClass: '',
    excerpt: '焦虑时如何自我安顿，怎样不被他人的情绪裹挟。给内心留一块不被侵占的地方。',
    date: '2026-08-28', read: 10, featured: false
  },
  {
    slug: 'body-foundation',
    title: '身体是这平米的地基',
    cat: 'body', catLabel: '身体地基', tagClass: '',
    excerpt: '睡眠、精力与久坐：不谈健身打卡，只谈如何稳住底层操作系统。',
    date: '2026-08-20', read: 7, featured: false
  },
  {
    slug: 'boundaries',
    title: '人际中的一平米：学会拒绝',
    cat: 'relation', catLabel: '关系与边界', tagClass: '',
    excerpt: '边界不是冷漠，是保护自己有限的时间与精力。好好拒绝，是门必修课。',
    date: '2026-08-12', read: 8, featured: false
  },
  {
    slug: 'environment-design',
    title: '环境设计：让好行为更容易发生',
    cat: 'action', catLabel: '一平米行动', tagClass: '',
    excerpt: '与其每天和诱惑搏斗，不如把手机放远、把书放近，重新摆好这一平米的家具。',
    date: '2026-09-22', read: 9, featured: false
  },
  {
    slug: 'task-breakdown',
    title: '任务拆解：把大山变成台阶',
    cat: 'action', catLabel: '一平米行动', tagClass: '',
    excerpt: '拖延不是因为任务难，而是因为它模糊。拆到能立刻动手，人就自然走得上去了。',
    date: '2026-09-29', read: 10, featured: false
  },
  {
    slug: 'deep-work',
    title: '注意力管理：深度工作的入门',
    cat: 'action', catLabel: '一平米行动', tagClass: '',
    excerpt: '真正稀缺的不是时间，而是不被打断的一整块注意力。找到并保护你的高能时段。',
    date: '2026-10-06', read: 11, featured: false
  },
  {
    slug: 'sleep',
    title: '睡眠：守住最便宜的续航',
    cat: 'body', catLabel: '身体地基', tagClass: '',
    excerpt: '熬夜是拿第二天的清醒度买单。守住睡眠，就守住了一平米的地基。',
    date: '2026-09-24', read: 8, featured: false
  },
  {
    slug: 'desk-tidying',
    title: '收纳：桌面即心境',
    cat: 'body', catLabel: '身体地基', tagClass: '',
    excerpt: '整理这一平米，是最直观的“我能掌控生活”的练习。有序的桌面，带来安定的心。',
    date: '2026-10-01', read: 7, featured: false
  },
  {
    slug: 'focus-space',
    title: '专注：在公共空间里造一个结界',
    cat: 'body', catLabel: '身体地基', tagClass: '',
    excerpt: '用一套固定的小仪式，在喧闹的宿舍里圈出属于你的一平米安静。',
    date: '2026-10-08', read: 8, featured: false
  },
  {
    slug: 'self-inventory',
    title: '盘点真实的自己：决策的起点是事实',
    cat: 'direction', catLabel: '方向与决策', tagClass: 'tag-clay',
    excerpt: '能力、资源、兴趣、性格——上看星空之前，先低头看清脚下的土地。',
    date: '2026-09-26', read: 11, featured: false
  },
  {
    slug: 'control-boundary',
    title: '分清可控与不可控：把力气用在对的地方',
    cat: 'direction', catLabel: '方向与决策', tagClass: 'tag-clay',
    excerpt: '看清边界，是为了安心经营边界内的那一平米，而不是为环境自我攻击。',
    date: '2026-10-03', read: 10, featured: false
  },
  {
    slug: 'small-experiments',
    title: '用小步验证代替空想：方向是试出来的',
    cat: 'direction', catLabel: '方向与决策', tagClass: 'tag-clay',
    excerpt: '把纠结的大选择，变成两周就能完成的小实验。用真实反馈代替想象。',
    date: '2026-10-10', read: 10, featured: false
  },
  {
    slug: 'involution',
    title: '内卷与努力的通货膨胀',
    cat: 'mind', catLabel: '一平米思维', tagClass: '',
    excerpt: '当努力变成入场券，个体怎么办？看清机制，跳出无意义的消耗。',
    date: '2026-09-28', read: 11, featured: false
  },
  {
    slug: 'attention-economy',
    title: '注意力被平台收割的现实',
    cat: 'mind', catLabel: '一平米思维', tagClass: '',
    excerpt: '“就刷五分钟”结果一小时没了。看清机制，把注意力主权拿回来。',
    date: '2026-10-05', read: 10, featured: false
  },
  {
    slug: 'multiple-lives',
    title: '成功叙事的单一化，与多元生活的可能',
    cat: 'mind', catLabel: '一平米思维', tagClass: '',
    excerpt: '当成功只剩一种模板，偏离它的人都会觉得自己失败。而生活不止一种活法。',
    date: '2026-10-12', read: 11, featured: false
  },
  {
    slug: 'value-ordering',
    title: '价值排序：当「想要」和「该要」冲突时',
    cat: 'direction', catLabel: '方向与决策', tagClass: 'tag-clay',
    excerpt: '什么都想要，是排序没做完。用取舍而非清单，看清自己真正在意什么。',
    date: '2026-12-21', read: 12, featured: false
  },
  {
    slug: 'borrowed-desires',
    title: '你以为的「我」，有多少是别人给的',
    cat: 'mind', catLabel: '一平米思维', tagClass: '',
    excerpt: '很多「我想要」经不起三次追问。分清自己感到的和被期待感到的，是自我认知的第一道题。',
    date: '2026-12-21', read: 11, featured: false
  },
  {
    slug: 'action-records',
    title: '用记录代替决心：让行动告诉你你是谁',
    cat: 'action', catLabel: '一平米行动', tagClass: '',
    excerpt: '你不是不够了解自己，是只用回忆了解自己。一周不评价的行为日志，比一百次决心更能看清方向。',
    date: '2026-12-21', read: 10, featured: false
  },
  {
    slug: 'anxiety-as-signal',
    title: '焦虑在替你回答一个重要问题',
    cat: 'emotion', catLabel: '守住情绪', tagClass: '',
    excerpt: '焦虑不是要你安静下来，是要你把那件事说出来。顺着它，往往能摸到自己在乎什么。',
    date: '2026-12-21', read: 11, featured: false
  },
  {
    slug: 'energy-ledger',
    title: '精力账本：你不是懒，是能量被透支了',
    cat: 'body', catLabel: '身体地基', tagClass: '',
    excerpt: '时间等量，能量不等。把「我是不是不够努力」换成「我今天有多少可用的能量」。',
    date: '2026-12-21', read: 10, featured: false
  },
  {
    slug: 'others-as-mirror',
    title: '从别人眼里看见自己，也看见局限',
    cat: 'relation', catLabel: '关系与边界', tagClass: '',
    excerpt: '把别人的评价当数据，不要当判决。反馈用来校准自我认知，不用来替你定方向。',
    date: '2026-12-21', read: 11, featured: false
  },
  {
    slug: 'identity-labels',
    title: '「我就是这样的人」：标签如何替你关上门',
    cat: 'mind', catLabel: '一平米思维', tagClass: '',
    excerpt: '标签本是描述，慢慢变成了边界。做一次标签审计，把身份句改写回可检验的情境句。',
    date: '2026-12-21', read: 12, featured: false
  },
  {
    slug: 'small-deliverables',
    title: '从输入到交付：让作品替你回答「我适合什么」',
    cat: 'action', catLabel: '一平米行动', tagClass: '',
    excerpt: '收藏、笔记、课程都算输入，只有交付会产生反馈。用最小可交付物拿到真实回音。',
    date: '2026-12-21', read: 11, featured: false
  },
  {
    slug: 'self-judgment',
    title: '别把复盘做成审判：自我攻击如何遮住真实的你',
    cat: 'emotion', catLabel: '守住情绪', tagClass: '',
    excerpt: '「我怎么这么废」只给结论不给信息。把审判句改成观察句，才看得清真实的边界。',
    date: '2026-12-21', read: 11, featured: false
  },
  {
    slug: 'sustainable-pace',
    title: '别用冲刺的方式过四年：身体的长期主义',
    cat: 'body', catLabel: '身体地基', tagClass: '',
    excerpt: '通宵赶完、周末补觉、考完再养身体。用「最低维持线」代替一次次重启。',
    date: '2026-12-21', read: 10, featured: false
  },
  {
    slug: 'possible-selves',
    title: '你能想到的未来，来自你见过的人',
    cat: 'relation', catLabel: '关系与边界', tagClass: '',
    excerpt: '问题不在想象力，在信息样本太窄。用五次跨样本访谈，把候选选项集扩容。',
    date: '2026-12-21', read: 12, featured: false
  },
  {
    slug: 'after-the-choice',
    title: '选完之后：与「另一条路」相处',
    cat: 'direction', catLabel: '方向与决策', tagClass: 'tag-clay',
    excerpt: '反复怀疑未必是选错，可能是没给选择留出经营期。可逆性分类、不复核期与固定复盘节点。',
    date: '2026-12-21', read: 12, featured: false
  },
  {
    slug: 'future-self',
    title: '「以后再说」：你正在把生活推给一个陌生人',
    cat: 'mind', catLabel: '一平米思维', tagClass: '',
    excerpt: '未来自我连续性、时间贴现与四年的「临时感」。把远期叙事兑换成这周一个可核对的动作。',
    date: '2026-12-22', read: 12, featured: false
  },
  {
    slug: 'parallel-paths',
    title: '「都留条后路」的代价：多线程如何稀释方向感',
    cat: 'action', catLabel: '一平米行动', tagClass: '',
    excerpt: '四条线各推三小时，切换成本让自我认知失去分辨率。用主线制、继续与退出条件重新分配一平米。',
    date: '2026-12-22', read: 12, featured: false
  },
  {
    slug: 'uncertainty-tolerance',
    title: '急着要答案，往往只是受不了「还不知道」',
    cat: 'emotion', catLabel: '守住情绪', tagClass: '',
    excerpt: '仓促收口常是给焦虑止痛。区分信息不足与不适感，给悬着的状态装一个有日期的容器。',
    date: '2026-12-22', read: 12, featured: false
  },
  {
    slug: 'state-before-choice',
    title: '疲惫时的「我不适合」，可能只是身体状态在说话',
    cat: 'body', catLabel: '身体地基', tagClass: '',
    excerpt: '内感受与状态依赖判断：身体读数会被误读成方向结论。设一道状态门槛，跨状态各问一次。',
    date: '2026-12-22', read: 12, featured: false
  },
  {
    slug: 'family-expectations',
    title: '父母的期待，怎么听才不弄丢自己的方向',
    cat: 'relation', catLabel: '关系与边界', tagClass: '',
    excerpt: '顺从和对抗都仍被期待定义。把那句话拆成信息、担忧与要求，做一次非对抗式的方向谈话。',
    date: '2026-12-22', read: 13, featured: false
  },
  {
    slug: 'ordinary-day',
    title: '你向往的可能是宣传片：把一条路还原成普通的一天',
    cat: 'direction', catLabel: '方向与决策', tagClass: 'tag-clay',
    excerpt: '结果偏好不等于过程偏好。用一日还原表、过程偏好清单与最糟日常测试，先看日常再谈方向。',
    date: '2026-12-22', read: 13, featured: false
  },
  {
    slug: 'narrative-self',
    title: '你给自己讲的那套故事，删掉了多少事实',
    cat: 'mind', catLabel: '一平米思维', tagClass: '',
    excerpt: '叙事同一性让过去显得连贯，也删掉了方向需要的证据。用事实/解释分栏与三版本叙事，让事实单独待一会儿。',
    date: '2026-12-24', read: 12, featured: false
  },
  {
    slug: 'fluency-trap',
    title: '「看懂了」不等于「会了」：熟悉感如何骗过你的自我评估',
    cat: 'action', catLabel: '一平米行动', tagClass: '',
    excerpt: '加工流畅性与解释性深度错觉：重读带来的掌握感不是能力信号。用闭卷提取与能力审计表重新校准「我会什么」。',
    date: '2026-12-24', read: 12, featured: false
  },
  {
    slug: 'emotion-granularity',
    title: '「就是有点烦」：情绪粒度低，会让你看不清自己在乎什么',
    cat: 'emotion', catLabel: '守住情绪', tagClass: '',
    excerpt: '词越少，能从情绪里读出的信息越少。用三维标注、词族分级与对症小动作，把「有点烦」多问一层。',
    date: '2026-12-24', read: 12, featured: false
  },
  {
    slug: 'body-clock',
    title: '「早上就是不行」未必是懒：昼夜节律与社会时差',
    cat: 'body', catLabel: '身体地基', tagClass: '',
    excerpt: '时型与社会时差：把早八的昏沉从自律问题还原成两张时刻表错位，再用一周清醒度曲线把高能窗口对齐任务。',
    date: '2026-12-24', read: 12, featured: false
  },
  {
    slug: 'weak-ties',
    title: '最亲近的人，往往最不能告诉你未来能怎样',
    cat: 'relation', catLabel: '关系与边界', tagClass: '',
    excerpt: '同质性与网络密度让小圈子信息冗余。画一张关系-信息图，分清支持型与增量型关系，每月做一次低压力弱连接维护。',
    date: '2026-12-24', read: 13, featured: false
  },
  {
    slug: 'outside-view',
    title: '「别人走这条路用了多久」：用外部视角校准你对未来的估计',
    cat: 'direction', catLabel: '方向与决策', tagClass: 'tag-clay',
    excerpt: '规划谬误让内部视角系统性偏乐观。用可证伪的估计句、参考类取样、三段估计与预验尸，给判断多一条出处。',
    date: '2026-12-24', read: 13, featured: false
  }
];
