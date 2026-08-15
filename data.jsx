// ===== 全局数据：已脱敏 v5 =====
// 项目名脱敏：使用希腊字母代号
// 人名脱敏：使用职能名替代

const STAGES = [
  { id: 'home', num: '00', label: '首页总览', short: '首页' },
  { id: 'initiation', num: '01', label: '立项', short: '立项' },
  { id: 'milestone', num: '02', label: '里程碑', short: '里程碑' },
  { id: 'review', num: '03', label: '项目 Review', short: 'Review' },
  { id: 'launch', num: '04', label: '上线 / 最小运营 / 结项停服', short: '上线最小运营' },
  { id: 'asset', num: '05', label: '资产回收', short: '资产回收' },
  { id: 'retrospect', num: '06', label: '复盘优化', short: '复盘优化' },
  { id: 'reuse', num: '07', label: '资产复用', short: '资产复用' },
];

// 脱敏项目名
const PROJECT_CODES = ['α', 'β', 'γ', 'δ', 'ε', 'ζ', 'η', 'θ', 'ι', 'κ'];

// ===== 首页 =====
const HOME_DATA = {
  eyebrow: "Joyce's PMO 7-Stage AI Workflow",
  title: (
    <>
      PMO 7 阶段 <em>AI 化</em>全流程
    </>
  ),
  desc: '围绕项目全生命周期的 7 个关键阶段，PMO 团队通过引入 AI Agent 与自动化工作流，系统性地将重复性事务、信息汇总、文档生成与节点追踪等工作交由机器完成，使项目管理者聚焦决策与价值交付，实现整体效能的阶跃式提升。',
  aiSkill: {
    name: '7 阶段全链路 AI 化',
    value: '从立项决策到资产复用，20+ AI skill 嵌入 PMO 标准作业流程，端到端覆盖项目管理全生命周期。',
  },
};

// ===== 立项（v10 改造：图1 7阶段0~6 + 人名脱敏 + 图2 4维对比） =====
const INITIATION_DATA = {
  subPhases: [
    // 阶段 0 立项探索方案&预算审批
    {
      title: '立项探索方案&预算审批',
      items: [
        { text: '制作人 + 发行制作人 基于 50W 基准', type: '' },
        { text: '邮件确认后报 PM 决策人 & 业务负责人', type: '' },
        { text: '与财务、C&B、PM 决策人 沟通', type: '' },
      ],
    },
    // 阶段 1 立项评审会前准备
    {
      title: '立项评审会前准备',
      items: [
        { text: '制作人输入业务信息及评审信息', type: '' },
        { text: '跨部门评审团给出评审意见', type: '' },
        { text: '由业务负责人和人力接口人确定结论', type: '' },
      ],
    },
    // 阶段 2 立项筹备
    {
      title: '立项筹备',
      items: [
        { text: '团队建立结构方案，MUA 星级要求', type: '' },
        { text: '技术评估：FB / GB / AU / CA', type: '' },
        { text: '商业化评估 @商业化 BP @数据 BP', type: '' },
        { text: '✓ $1M 预算内提清玩法素材…', type: 'check' },
      ],
    },
    // 阶段 3 7D 阶段
    {
      title: '7D 阶段',
      items: [
        { text: '支付测评 @PM 决策人 & 数据分析师', type: '' },
        { text: '商业化评估 @商业化 BP @数据 BP', type: '' },
        { text: '✓ $1M 预算内提清玩法素材…', type: 'check' },
      ],
    },
    // 阶段 4 SL1.0 阶段
    {
      title: 'SL1.0 阶段',
      items: [
        { text: '支付测评 @PM 决策人 & 数据分析师', type: '' },
        { text: '产品例：验证 2.0 版本的留存', type: '' },
        { text: '商业化评估 @商业化 BP @数据 BP @研发接口人', type: '' },
        { text: '🎯 D30 Retention 目标…', type: 'target' },
      ],
    },
    // 阶段 5 SL2.0 阶段
    {
      title: 'SL2.0 阶段',
      items: [
        { text: '支付测评 @PM 决策人 & 数据分析师', type: '' },
        { text: '商业化评估 @商业化 BP @数据 BP @研发接口人', type: '' },
        { text: '🎯 预估周期间 ROI 及 CPI 稳定性…', type: 'target' },
      ],
    },
    // 阶段 6 GL 阶段
    {
      title: 'GL 阶段',
      items: [
        { text: '周度卡牌监控下预测与实际达成', type: '' },
        { text: '初始的回本预测是保守版 LTV 目标值', type: '' },
        { text: '🎯 各阶段各模块核心观测指标…', type: 'target' },
      ],
    },
  ],
  // 6 决策点（按图1底部 0~5 编号）
  decisionPoints: [
    { num: '0', label: '需求准入' },
    { num: '1', label: '可行性通过' },
    { num: '2', label: '资源确认' },
    { num: '3', label: '跨部门对齐' },
    { num: '4', label: '评审通过' },
    { num: '5', label: '正式立项批复' },
  ],
  // 图2 指定的 4 维对比（仅 4 维度，其他不写）
  compareTable: [
    {
      dim: '立项书产出',
      traditional: 'PM 手动撰写，2-3 天完成',
      ai: 'AI 基于需求模板自动生成，30 分钟出初稿',
    },
    {
      dim: '资源估算',
      traditional: '依赖 PM 经验，偏差大',
      ai: '历史项目数据建模，区间估算准确度 ↑30%',
    },
    {
      dim: '跨部门对齐',
      traditional: '人工逐一 @，容易遗漏',
      ai: 'AI 自动路由到对应负责人，按模块匹配',
    },
    {
      dim: '决策点跟踪',
      traditional: '靠人工记忆与会议纪要回溯',
      ai: '6 决策点结构化记录，状态实时可查',
    },
  ],
};

// ===== 里程碑 =====
const MILESTONE_DATA = {
  title: '里程碑',
  subtitle: '从里程碑变化到测试节点追踪全覆盖',
  intro: '里程碑管理是项目进度的脉搏。AI 将里程碑变更监测、风险预警、测试节点追踪全链路自动化，从"月度拍快照"升级为"实时感知 + 主动预警"。',
  aiSkill: {
    name: '里程碑智能追踪 Agent',
    value: '从里程碑变化到测试节点追踪全覆盖 · 自动监测 + 主动预警 + 信息自动汇总',
  },
  triggerItems: [
    { icon: '📋', text: '里程碑变更自动记录与归档', time: '实时' },
    { icon: '⚠️', text: '关键节点延期自动升级预警', time: 'T-3 天' },
    { icon: '📊', text: '项目健康度看板自动生成', time: '每日 9:00' },
    { icon: '🧪', text: '测试节点进度自动追踪', time: '每日' },
    { icon: '📮', text: '风险项自动汇总推送 PM 群', time: '每周五' },
  ],
  projectTable: {
    title: '项目信息自动收集',
    subtitle: '10 个项目 · 自动抓取多源数据',
    headers: ['项目代号', '类型', '当前阶段', '里程碑状态'],
    rows: [
      [PROJECT_CODES[0], 'SLG', '稳定运营', '正常'],
      [PROJECT_CODES[1], '基础架构', 'SL2.0', '正常'],
      [PROJECT_CODES[2], '休闲', 'SL1.0', '预警'],
      [PROJECT_CODES[3], 'RPG', '研发中', '正常'],
      [PROJECT_CODES[4], '工具', '7D 快速验证', '延期'],
      [PROJECT_CODES[5], '运营', '立项筹备', '正常'],
      [PROJECT_CODES[6], '平台', '研发中', '正常'],
      [PROJECT_CODES[7], '数据', 'SL2.0', '预警'],
      [PROJECT_CODES[8], '美术', '支持中', '正常'],
      [PROJECT_CODES[9], '中台', '优化迭代', '正常'],
    ],
  },
  compareTable: [
    {
      dim: '项目状态收集',
      traditional: 'PMO 群发收集 + 人工汇总 1 天',
      ai: '系统自动抓取，0 等待出汇总',
    },
    {
      dim: '里程碑变更识别',
      traditional: 'PM 手工更新 Excel，信息滞后',
      ai: '多源数据自动同步，实时刷新',
    },
    {
      dim: '风险预警',
      traditional: '月度 Review 才发现，错失窗口期',
      ai: '实时监测 + 自动分级预警',
    },
    {
      dim: '测试节点追踪',
      traditional: '人工跟进测试排期，容易漏项',
      ai: '测试计划自动关联里程碑，进度可视',
    },
    {
      dim: '月报产出',
      traditional: '3-5 天整理汇总',
      ai: '一键生成，数据自动填充',
    },
  ],
};

// ===== Review =====
const REVIEW_DATA = {
  title: '项目 Review',
  subtitle: 'OKR · 项目进度 · 人效 一站式 Review · 项目管理三角形贯穿',
  intro: '项目 Review 不仅是进度跟进，更是对项目管理三角形（范围 / 时间 / 成本 → 质量）的动态平衡检视。AI 将数据收集、四象限归类、满意度分析自动化，把 Review 的准备时间从"一周"压缩到"一小时"。',
  aiSkill: {
    name: 'Review 三件套 Agent',
    value: 'OKR 四象限自动归类 + 项目 dashboard 自动生成 + 人效数据自动聚合',
  },
  trio: {
    okr: {
      title: 'OKR Review',
      subtitle: '4 象限自动归类 · 12 人团队',
      quadrants: [
        { label: '高绩效高潜力', num: '3', type: 'green' },
        { label: '高绩效稳潜力', num: '4', type: 'amber' },
        { label: '待提升高潜力', num: '3', type: 'amber' },
        { label: '待关注', num: '2', type: 'red' },
      ],
    },
    progress: {
      title: '项目 Review',
      subtitle: '三角形动态散点 · 14 项目健康度',
    },
    efficiency: {
      title: '人效 Review',
      subtitle: '月度满意度 + 双向评价',
      bars: [
        { label: '项目协作满意度', value: 87 },
        { label: '中台支持满意度', value: 82 },
        { label: '流程顺畅度', value: 76 },
      ],
      dimensions: [
        '项目团队 → 中台支持评价',
        '中台团队 → 项目协作评价',
      ],
    },
  },
  compareTable: [
    {
      dim: 'Review 材料准备',
      traditional: '各 PM 手动整理，耗时 3-5 天',
      ai: 'AI 自动汇总生成，半天内完成',
    },
    {
      dim: '数据可视化',
      traditional: '手动制图，格式不统一',
      ai: '自动生成标准图表，10 项目一键出图',
    },
    {
      dim: 'OKR 评估',
      traditional: '主观判断为主，标准不一',
      ai: '4 象限自动分类，数据驱动',
    },
    {
      dim: '人效数据收集',
      traditional: 'HRBP 逐一回收，周期长',
      ai: '月度自动收集，双向评价直达',
    },
    {
      dim: '项目三角评估',
      traditional: '凭经验判断，维度模糊',
      ai: 'SCOPE/TIME/COST 量化评估 + QUALITY',
    },
    {
      dim: '会议纪要',
      traditional: '专人记录 + 会后半天整理',
      ai: '自动转写 + AI 提炼纪要，会后 5 分钟出稿',
    },
  ],
};

// ===== 上线 / 最小运营 / 结项停服（V8 第五页 1:1 复刻 · 8/15 23:56 Kitti 锁版 V10.4） =====
const LAUNCH_DATA = {
  title: '上线 / 最小运营 / 结项停服',
  subtitle: '三选一流程路径 · AI 让每个项目都善始善终',
  intro: '项目收尾阶段三选一，AI 自动匹配路径并加速执行',
  aiSkill: {
    name: '上线 / 最小运营 / 结项停服 三选一 Agent',
    value: '文档变更自动群内小卡片 + V6.0 WBS 节点跟进 · 启动 30s，执行 1-2 周',
  },
  paths: [
    {
      type: 'green',
      badge: 'PATH A',
      title: '上线',
      desc: '项目达到上线标准，进入正式发布流程',
      features: [
        '上文档自动检查完整性',
        '30 秒校准出稿',
        '灰度 → 全面发布自动推进',
        '上线后数据监控自动启动',
      ],
    },
    {
      type: 'amber',
      badge: 'PATH B',
      title: '最小化运营',
      desc: '项目进入维护状态，仅保留基础运营',
      features: [
        '最小团队配置方案推荐',
        '核心资产持续维护',
        '成本优化自动测算',
        '定期健康检查提醒',
      ],
    },
    {
      type: 'red',
      badge: 'PATH C',
      title: '结项停服',
      desc: '项目正式结项，资产回收与归档',
      features: [
        '结项 WBS 自动拆解',
        '30 秒校准出稿',
        '资产回收全流程追踪',
        '知识库自动沉淀',
      ],
    },
  ],
  notifyCards: [
    {
      title: 'AI 群通知 · 项目上线',
      sub: '上线启动自动群内小卡片推送',
      projectName: 'α',
      label: '上线',
      checklistTitle: '上线 Checklist (4/4)',
      checklistItems: [
        { text: '上线文档已就绪', done: true },
        { text: '测试计划已对齐所有平台', done: true },
        { text: '1 键发布 checklist 自动校验', done: true },
        { text: '上线后自动运行监控', done: true },
      ],
      wbsTitle: 'WBS 节点自动跟进',
      wbsSub: '上线流程 · 5 个核心节点',
      wbsNodes: [
        { text: '上线文档发布', owner: 'PMO', status: 'done' },
        { text: '灰度发布启动', owner: '制作人', status: 'done' },
        { text: '全面发布', owner: 'IT 管理员', status: 'doing' },
        { text: '数据监控启动', owner: 'PMO', status: 'pending' },
        { text: 'J 复查', owner: 'PM', status: 'pending' },
      ],
    },
    {
      title: 'AI 群通知 · 项目结项',
      sub: '结项启动自动群内小卡片推送',
      projectName: 'β',
      label: '结项',
      checklistTitle: '结项 WBS 进度 (3/7)',
      checklistItems: [
        { text: '结项通知已发布', done: true },
        { text: '资产清单已确认', done: true },
        { text: 'IT 权限回收中', doing: true },
        { text: '财务结算启动', pending: true },
        { text: '固定资产回收', pending: true },
        { text: '结项复盘报告', pending: true },
        { text: '资产入库归档', pending: true },
      ],
      wbsTitle: 'WBS 节点自动跟进',
      wbsSub: 'V6.0 结项流程 · 7 个核心节点',
      wbsNodes: [
        { text: '项目结项通知发布', owner: 'PMO', status: 'done' },
        { text: '资产清单确认', owner: '制作人', status: 'done' },
        { text: 'IT 权限回收', owner: 'IT 管理员', status: 'doing' },
        { text: '财务结算启动', owner: '财务', status: 'doing' },
        { text: '固定资产回收', owner: '行政', status: 'pending' },
        { text: '结项复盘报告', owner: 'PMO', status: 'pending' },
        { text: '资产入库归档', owner: 'PMO', status: 'pending' },
      ],
    },
  ],
  compareTable: [
    {
      dim: '上线决策',
      traditional: 'PM 凭经验列发布 checklist，容易漏项',
      ai: '4 文档就绪 + 测试计划对齐 = 1 键发布校验',
    },
    {
      dim: '最小化运营',
      traditional: '一刀切关停，资产全丢',
      ai: '资产保留 + 流量缩减 + 团队转岗，资产可复用',
    },
    {
      dim: '结项决策',
      traditional: 'PM 加班 1 周写结项报告',
      ai: '4 段式结项 Agent，30 秒校准出稿',
    },
    {
      dim: '资产回收',
      traditional: '跨部门协调，周期长',
      ai: 'WBS 自动拆解与跟进',
    },
    {
      dim: '通知跟进',
      traditional: '手动群通知 + 逐一跟进，容易遗漏',
      ai: 'AI 自动群内小卡片通知 + WBS 节点自动跟进',
    },
    {
      dim: '数据一致',
      traditional: '多版本文档易出错',
      ai: '单一数据源自动同步',
    },
  ],
};

// ===== 资产回收（V4 阶段 5 视觉 · 8/15 03:28 Kitti 锁版 1:1 复刻） =====
const ASSET_DATA = {
  title: '资产回收',
  subtitle: '14 大模块标准化回收 · 每个项目都是别人的起点',
  intro: '项目结束后，14 大模块要回收。AI 把 checklist 自动按项目类型裁剪，按接口人自动@。',
  aiSkill: {
    name: '14 模块回收 Agent',
    value: '项目类型智能裁剪 14 模块 checklist + 自动匹配接口人 + 实时看板，PMO 全程不用追。',
  },
  // 顶部 4 大统计
  assetStats: [
    { num: '14', label: '回收模块' },
    { num: '50+', label: '关键事项' },
    { num: '8', label: '职能接口人' },
    { num: '95%', label: '资产回收率' },
  ],
  // 14 大模块 checklist
  modules: [
    { name: '通知/沟通', count: '3 项', owner: '项目 PM / 制作人', items: ['结项通知发布', '全员沟通会', '交接确认'] },
    { name: '执行-人力', count: '5 项', owner: 'HRBP', items: ['主动/被动离职计划', '离职名单确认', 'e-HR 批量申请', '项目与部门确认', '人员转岗安排'] },
    { name: 'IT 权限', count: '2 项', owner: 'IT 管理员', items: ['系统离职流程确认', 'IT 权限关闭'] },
    { name: '固定资产', count: '3 项', owner: '行政', items: ['HRBP 确认离职清单', '人员资产核实', 'PeopleSoft 系统完成'] },
    { name: '软资产-AI', count: '1 项', owner: 'AI 平台', items: ['AI 账号自动回收'] },
    { name: '软资产-代码', count: '4 项', owner: '技术中台', items: ['SVN/Gitlab 地址确认', '配套文档+编译调试', '在线项目打包机封存', '融资项目技术资产清单'] },
    { name: '软资产-美术', count: '4 项', owner: '美术中台 / PMO', items: ['SC 数据库美术归档确认', '外包美术资源归档', '美术资源分类盘点', '融资项目进口资源清单'] },
    { name: '软资产-策划', count: '1 项', owner: 'PMO', items: ['游戏设计文档盘点/分类/回收'] },
    { name: '下架停服&发行技术', count: '19 项', owner: '发行技术 / 法务', items: ['合规评估（国内项目）', '实体资源清理', '产品账号回收/注销', '停服应急预案', '官网/支付渠道/客服工具 等'] },
    { name: '资金-综合采购', count: '2 项', owner: '采购 / 财务', items: ['在途采购盘点', '供应商叫停/中止谈判'] },
    { name: '美术外包', count: '6 项', owner: '外包管理商务', items: ['供应商暂停+资源清单', '核对清单', '验收资源+结算', '核对验收情况', '确认最终结算金额', '确认最终结算清单'] },
    { name: '财务', count: '4 项', owner: '财务', items: ['成本中心变更', '预算回收', '未结费用结算', '财务系统归档'] },
    { name: 'PMO', count: '3 项', owner: 'PMO', items: ['项目文档归档', '项目数据备份', '资产复用标签化'] },
    { name: '法务', count: '2 项', owner: '法务', items: ['合同终止确认', '知识产权确认'] },
  ],
  // 回收效果对比（5 项横向卡片）· 8/15 23:56 Kitti 锁版顺序
  compareItems: [
    { label: '资产清单', old: 'PM 凭记忆手写', new: '4 文档自动生成' },
    { label: '接口人匹配', old: '人工逐一确认', new: 'AI 自动路由' },
    { label: '进度追踪', old: 'Excel 手动更新', new: '实时看板 + 逾期预警' },
    { label: '资产入库', old: '散落各系统', new: '资产库统一 + AI 打标' },
    { label: '复用率', old: '< 10%', new: '60%+（目标）', highlight: true },
  ],
  // 5 行详细对比表
  compareTable: [
    { dim: 'checklist 生成', traditional: 'PM 凭经验列，不同项目质量参差不齐', ai: '14 模块 checklist 按项目类型智能裁剪' },
    { dim: '接口人匹配', traditional: '人工逐一@，经常找错人', ai: 'AI 自动路由到对应负责人，按模块匹配' },
    { dim: '进度追踪', traditional: 'Excel 手动更新，信息滞后', ai: '每日更新完成率，逾期自动升级预警' },
    { dim: '资产盘点', traditional: '人工盘点，容易遗漏', ai: '4 类资产自动识别归类入库' },
    { dim: '回收周期', traditional: '2-4 周（催办 + 确认）', ai: '1 周内完成（自动催办 + 实时看板）' },
  ],
};

// ===== 复盘优化（V4 阶段 6 视觉 · 8/15 03:28 Kitti 锁版 1:1 复刻） =====
const RETROSPECT_DATA = {
  title: '复盘优化',
  subtitle: '4 段式实战框架 · 下次不踩同一个坑',
  intro: '复盘 = 业务 / 数据 / 流程 / 团队 4 段式。AI 从 4 源自动抓数据，PM 30 分钟校准出稿。',
  aiSkill: {
    name: '4 段式复盘 Agent',
    value: '4 源自动抓数据 → 业务/数据/流程/团队 4 段式初稿，PM 30 分钟校准出稿。',
  },
  // 4 段式复盘框架
  fourSections: [
    { num: '01', title: '业务复盘', desc: '从市场、竞品、用户角度，复盘项目业务表现与策略效果。', source: '数据来源：业务报表 / 市场数据 / 用户反馈' },
    { num: '02', title: '数据复盘', desc: '核心数据指标拆解：留存、付费、ROI、LTV 等关键数据归因分析。', source: '数据来源：BI 系统 / 埋点数据 / 财务数据' },
    { num: '03', title: '流程复盘', desc: '回顾项目全流程执行情况，识别流程卡点和效率瓶颈。', source: '数据来源：项目管理系统 / WBS 记录 / 会议纪要' },
    { num: '04', title: '团队复盘', desc: '团队协作、人效、组织配合的回顾与改进建议。', source: '数据来源：人效系统 / 满意度调研 / 双向评价' },
  ],
  // 3 个项目复盘案例
  cases: [
    {
      type: 'SL2.0 → GL 复盘',
      project: '项目 A',
      meta: [
        { label: '项目周期', value: '4 个月' },
        { label: '团队规模', value: '22 人' },
      ],
      highlights: [
        '业务侧：对标新游戏数据，CPI 达成 T1 标准',
        '数据侧：D7 留存 +23%，付费率 +15%',
        '流程侧：识别 3 个流程卡点，沉淀 8 条铁律',
        '团队侧：协作满意度从 78% 提升至 89%',
      ],
    },
    {
      type: '结项 V6.0 复盘',
      project: '项目 B',
      meta: [
        { label: '项目周期', value: '6 个月' },
        { label: '留守团队', value: '5 人' },
      ],
      highlights: [
        '业务侧：验证玩法不成立，及时止损避免更大损失',
        '数据侧：完整数据归因，明确核心问题所在',
        '流程侧：结项流程 V6.0 实战验证，30 分钟出稿',
        '团队侧：80% 成员顺利转岗，资产 100% 回收',
      ],
    },
    {
      type: '最小化运营复盘',
      project: '项目 C',
      meta: [
        { label: '运营周期', value: '3 个月' },
        { label: '团队规模', value: '8 人' },
      ],
      highlights: [
        '业务侧：最小化运营期间 ROI 转正，持续贡献利润',
        '数据侧：流量缩减 60%，收入仅下降 30%',
        '流程侧：资产保留完整，已对接资产复用库',
        '团队侧：核心成员保留，支持新项目复用',
      ],
    },
  ],
  // 5 行对比表（V5 4 行原文 + 新增「数据采集」+ reorder：复盘准备 / 数据采集 / 行动项追踪 / 复盘质量 / 知识沉淀）
  compareTable: [
    { dim: '复盘准备', traditional: 'PM 手动整理数据，耗时 2-3 天', ai: '项目全周期数据自动回溯，1 小时出框架' },
    { dim: '数据采集', traditional: '人工从 4+ 系统手动拉数据', ai: 'AI 从 4 源自动抓数据，自动归因' },
    { dim: '行动项追踪', traditional: '会后散落在各处，容易不了了之', ai: '行动项自动入库 + 进度追踪 + 闭环提醒' },
    { dim: '复盘质量', traditional: '依赖主持者经验，深浅不一', ai: '结构化框架 + 历史经验关联，深度更有保障' },
    { dim: '知识沉淀', traditional: '复盘文档归档即沉睡', ai: '经验标签化入库，新项目启动自动推送' },
  ],
};

// ===== 资产复用（V4 阶段 7 视觉 · 8/15 03:28 Kitti 锁版 1:1 复刻） =====
const REUSE_DATA = {
  title: '资产复用',
  subtitle: '最大杠杆点 · 让每个项目都成为下一个的起点',
  intro: '资产复用 = 新项目能直接接入历史资产。AI 把「识别 → 评估 → 审批 → 复用」4 步自动化。',
  aiSkill: {
    name: '资产复用 6 步审批 Agent',
    value: '识别可复用资产 → 整合表匹配 → 6 步审批自动推进，新项目 80% 资产可直接接入。',
  },
  // 4 步主流程
  reuseSteps: [
    { num: 'STEP 1', title: '识别可复用资产', desc: 'AI 从历史项目中自动识别可复用资产，按类型分类打标。', main: true },
    { num: 'STEP 2', title: '整合评估', desc: '对识别出的资产进行质量评估和复用价值判定。' },
    { num: 'STEP 3', title: '推进审批', desc: '6 步审批流程自动推进，来源方确认 + 成本分摊。', main: true },
    { num: 'STEP 4', title: '资产复用', desc: '新项目立项时直接调用，80% 资产可直接接入。' },
  ],
  // 4 大类可复用资产
  assetTypes: [
    { icon: '🎨', num: '320+', name: '美术资产', desc: '角色/场景/UI/特效等视觉资源' },
    { icon: '💻', num: '85+', name: '程序代码', desc: '通用框架/工具库/中间件模块' },
    { icon: '📄', num: '180+', name: '文档策划', desc: '设计文档/流程模板/铁律沉淀' },
    { icon: '📊', num: '280+', name: '数据资产', desc: '用户画像/测试数据/BI 看板模板' },
  ],
  // 6 步审批
  approvalSteps: ['资产识别', '匹配推荐', '复用申请', '来源方确认', '成本分摊', '授权复用'],
  // 4 大数字
  bigNumbers: [
    { value: '80%', label: '新项目资产复用率', source: '数据来源：近 12 月结项项目复用统计' },
    { value: '75%', label: '立项周期压缩', source: '数据来源：对比传统立项流程耗时' },
    { value: '300-500%', label: '资产 ROI', source: '数据来源：1 次沉淀 × 3-5 次复用测算' },
    { value: '100+', label: '可复用资产数', source: '数据来源：资产库当前已入库资产统计' },
  ],
  // 0→1 对比表（5 行，自建表，8/15 23:30 Kitti 改名 section 标题为"传统方式 vs AI 加持"）
  reuseCompareRows: [
    { dim: '新项目立项', traditional: '从 0 开始，全部重新设计开发', ai: '80% 复用既有资产，20% 针对性定制' },
    { dim: '立项周期', traditional: '1 个月（从零搭建）', ai: '1 周（资产复用 + AI 加持）' },
    { dim: '试错成本', traditional: '高（每次都是 0→1）', ai: '低（基于已有资产快速验证）' },
    { dim: '资产价值', traditional: '1 次（项目本身用完即弃）', ai: '3-5 次（被多个新项目复用）' },
    { dim: '团队上手', traditional: 'PM 第 1 天从零学业务', ai: 'PM 第 1 天就能上手（模板+Skill+trigger）' },
  ],
  // 5 行汇总对比表（用 V10 CompareTable）8/15 23:30 Kitti 删·section 不再展示
  // compareTable: [ ... ] 字段保留以备复用，但 REUSE section 不再引用
};

// 暴露到全局
Object.assign(window, {
  STAGES,
  HOME_DATA,
  INITIATION_DATA,
  MILESTONE_DATA,
  REVIEW_DATA,
  LAUNCH_DATA,
  ASSET_DATA,
  RETROSPECT_DATA,
  REUSE_DATA,
});
