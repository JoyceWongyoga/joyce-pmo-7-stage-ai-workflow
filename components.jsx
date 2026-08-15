// ===== 通用组件 =====
const { useState, useEffect, useRef } = React;

// AI skill 标签条
function AISkillBar({ children }) {
  return (
    <div className="ai-skill-bar">
      <span className="ai-skill-badge">AI skill</span>
      <span className="ai-skill-desc">{children}</span>
    </div>
  );
}

// 阶段标题
function StageTitle({ num, text, subtitle }) {
  return (
    <>
      <div className="stage-title">
        <span className="stage-title-num">{num}</span>
        <h2 className="stage-title-text">{text}</h2>
      </div>
      {subtitle && <p className="stage-subtitle">{subtitle}</p>}
    </>
  );
}

// 阶段说明条
function StageIntro({ children }) {
  return <div className="stage-intro">{children}</div>;
}

// AI skill 信息卡片
function AISkillCard({ name, value, icon }) {
  return (
    <div className="ai-skill-card">
      <div className="ai-skill-icon">
        <svg viewBox="0 0 24 24">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      </div>
      <div className="ai-skill-info">
        <div className="ai-skill-name">{name}</div>
        <div className="ai-skill-value">{value}</div>
      </div>
    </div>
  );
}

// 对比表
function CompareTable({ rows, caption = '传统方式 vs AI 加持' }) {
  return (
    <>
      <div className="compare-caption">{caption}</div>
      <table className="compare-table">
        <thead>
          <tr>
            <th>对比维度</th>
            <th>传统方式</th>
            <th>AI 加持后</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <td>{row.dim}</td>
              <td>{row.traditional}</td>
              <td>{row.ai}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

// ===== 侧边栏 =====
function Sidebar({ activeId, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-en">PMO · AI</div>
        <div className="sidebar-brand-zh">7 阶段全流程</div>
      </div>
      <nav className="sidebar-nav">
        {STAGES.map((stage) => (
          <a
            key={stage.id}
            className={`nav-item ${activeId === stage.id ? 'active' : ''}`}
            href={`#${stage.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(stage.id);
            }}
          >
            <span className="nav-item-num">{stage.num}</span>
            <span>{stage.label}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}

// ===== 首页 =====
function HomeSection() {
  return (
    <section id="home" className="section">
      <div className="hero">
        <div className="hero-eyebrow">{HOME_DATA.eyebrow}</div>
        <h1 className="hero-title">{HOME_DATA.title}</h1>
        <p className="hero-desc">{HOME_DATA.desc}</p>

        <div className="hero-ai-card">
          <div className="hero-ai-icon">
            <svg viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="hero-ai-info">
            <div className="hero-ai-name">{HOME_DATA.aiSkill.name}</div>
            <div className="hero-ai-value">{HOME_DATA.aiSkill.value}</div>
          </div>
        </div>

        <div className="overview-ruler">
          <div className="overview-ruler-title">7 阶段流程总览</div>
          <div className="ruler-track">
            {STAGES.slice(1).map((stage, i) => (
              <div key={stage.id} className="ruler-item" onClick={() => document.getElementById(stage.id)?.scrollIntoView({ behavior: 'smooth' })}>
                <div className="ruler-num">{stage.num}</div>
                <div className="ruler-dot"></div>
                <div className="ruler-label">{stage.short}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== 立项页（v10 改造：图1 7列横排 + 6决策点 + 图2 4维对比） =====
function InitiationSection() {
  const d = INITIATION_DATA;
  return (
    <section id="initiation" className="section initiation-v10">
      {/* 顶部 eyebrow 标签：STAGE 01 · 立项 */}
      <div className="stage-eyebrow">STAGE 01 · 立项</div>

      {/* 1. 立项 衬线大字标题 */}
      <h1 className="stage-hero-title">
        <span className="stage-hero-num">1.</span>
        <span>立项</span>
      </h1>

      {/* 0→1 副标题 */}
      <p className="stage-hero-subtitle">0→1 标准化孵化 · 创新创业项目流程</p>

      {/* intro 一句话 */}
      <div className="stage-intro">立项 = 选项目 + 走流程 + 建档案。AI 把三件事拆成可自动跑的动作。</div>

      {/* AI skill 卡片：AI 作品集 + 全流程跟进 Agent */}
      <div className="ai-skill-hero">
        <div className="ai-skill-hero-badge">
          <svg viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span>AI 作品集</span>
        </div>
        <div className="ai-skill-hero-body">
          <div className="ai-skill-hero-name">
            全流程跟进 <span className="ai-skill-hero-agent">Agent</span>
          </div>
          <div className="ai-skill-hero-value">
            <strong>自动按节点推进</strong>（指标提醒 / 跟进记录 / 4 文档建档），PM 只需做最终 go/no-go 决策书。
          </div>
        </div>
      </div>

      {/* 7 子阶段 × 6 决策点 标题行 */}
      <div className="phase-flow-header">
        <div className="phase-flow-header-icon">流</div>
        <div>
          <div className="phase-flow-header-title">7 个子阶段 × 6 个决策点</div>
          <div className="phase-flow-header-sub">从立项探索至 GL 上线，全链路阶段划分与评审标准</div>
        </div>
      </div>

      {/* 7 列子阶段卡（阶段 0 ~ 阶段 6） */}
      <div className="phase-grid">
        {d.subPhases.map((phase, i) => (
          <div key={i} className={`phase-card phase-card-${i}`}>
            <div className="phase-card-step">阶段 {i}</div>
            <div className="phase-card-title">{phase.title}</div>
            <ul className="phase-card-items">
              {phase.items.map((item, j) => (
                <li key={j} className={`phase-card-item ${item.type || ''}`}>{item.text}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 底部 6 决策点横排（决策点 0 ~ 决策点 5） */}
      <div className="phase-flow-decisions">
        {d.decisionPoints.map((dp, i) => (
          <div key={i} className="phase-flow-decision">
            <div className="phase-flow-decision-num">{dp.num}</div>
            <div className="phase-flow-decision-label">决策点 {dp.num}</div>
          </div>
        ))}
      </div>

      {/* 4 维对比表（仅图2 指定 4 维度） */}
      <CompareTable rows={d.compareTable} />
    </section>
  );
}

// ===== 里程碑页 =====
function MilestoneSection() {
  const d = MILESTONE_DATA;
  const statusDot = (s) => {
    const map = { '正常': 'green', '预警': 'amber', '延期': 'gray' };
    return map[s] || 'gray';
  };

  return (
    <section id="milestone" className="section">
      <AISkillBar>
        <strong>里程碑智能追踪 Agent</strong> · 从里程碑变化到测试节点追踪全覆盖
      </AISkillBar>
      <StageTitle num="02" text={d.title} subtitle={d.subtitle} />
      <StageIntro>{d.intro}</StageIntro>
      <AISkillCard name={d.aiSkill.name} value={d.aiSkill.value} />

      <div className="milestone-grid">
        {/* 项目信息收集表 */}
        <div className="info-collect-card">
          <div className="info-collect-title">
            <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
            {d.projectTable.title}
          </div>
          <div className="info-collect-sub">{d.projectTable.subtitle}</div>
          <table className="project-table">
            <thead>
              <tr>
                {d.projectTable.headers.map((h, i) => <th key={i}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {d.projectTable.rows.map((row, i) => (
                <tr key={i}>
                  <td><span className="project-code">项目 {row[0]}</span></td>
                  <td><span className="project-type">{row[1]}</span></td>
                  <td>{row[2]}</td>
                  <td><span className={`status-dot ${statusDot(row[3])}`}></span>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 触发跟踪点 */}
        <div className="trigger-visual">
          <div className="trigger-title">自动化追踪覆盖</div>
          <div className="trigger-track">
            {d.triggerItems.map((item, i) => (
              <div key={i} className="trigger-item">
                <div className="trigger-icon">{item.icon}</div>
                <div className="trigger-text">{item.text}</div>
                <div className="trigger-time">{item.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CompareTable rows={d.compareTable} />
    </section>
  );
}

// ===== 项目管理三角形动态示意（v10 Review 卡内嵌） =====
function ProjectTriangle() {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // 轮询等待 echarts CDN 异步加载完成（v10 fix 2026-08-15 03:20 修复空白）
    let pollId = null;
    let chart = null;
    let handleResize = null;
    let initialized = false;

    const init = () => {
      if (initialized || !chartRef.current) return;
      if (typeof echarts === 'undefined') return;
      initialized = true;
      if (pollId) { clearInterval(pollId); pollId = null; }

      chart = echarts.init(chartRef.current);

    // 三角形三顶点（坐标系内坐标）
    const top = [0, 100];     // Scope 顶
    const bl = [-60, -30];    // Time 左下
    const br = [60, -30];     // Cost 右下

    // 14 个项目散点（健康 6 / 关注 5 / 风险 3）
    const projects = [
      { name: '项目 A', pos: [-10, 50], health: 'good' },
      { name: '项目 B', pos: [ 20, 30], health: 'good' },
      { name: '项目 C', pos: [-30, 10], health: 'good' },
      { name: '项目 D', pos: [  5,  0], health: 'good' },
      { name: '项目 E', pos: [-45,-10], health: 'good' },
      { name: '项目 F', pos: [ 40, -5], health: 'good' },
      { name: '项目 G', pos: [-55,-20], health: 'warn' },
      { name: '项目 H', pos: [ 50,-20], health: 'warn' },
      { name: '项目 I', pos: [-15, 70], health: 'warn' },
      { name: '项目 J', pos: [ 25, 65], health: 'warn' },
      { name: '项目 K', pos: [  0,-20], health: 'warn' },
      { name: '项目 L', pos: [-40, 50], health: 'risk' },
      { name: '项目 M', pos: [ 45, 45], health: 'risk' },
      { name: '项目 N', pos: [ 30,-25], health: 'risk' }
    ];

    const goodData = projects.filter(p => p.health === 'good').map(p => ({ value: p.pos, name: p.name }));
    const warnData = projects.filter(p => p.health === 'warn').map(p => ({ value: p.pos, name: p.name }));
    const riskData = projects.filter(p => p.health === 'risk').map(p => ({ value: p.pos, name: p.name }));

    chart.setOption({
      tooltip: {
        trigger: 'item',
        formatter: function(p) {
          return p.data.name + '<br/>健康度：' + (p.seriesName === '健康' ? '良好' : p.seriesName);
        }
      },
      xAxis: { show: false, min: -80, max: 80, type: 'value' },
      yAxis: { show: false, min: -40, max: 115, type: 'value' },
      series: [
        // 三角形外框
        {
          type: 'custom',
          renderItem: function(params, api) {
            const tl = api.coord(top);
            const ll = api.coord(bl);
            const rl = api.coord(br);
            return {
              type: 'path',
              shape: {
                pathData: 'M ' + tl[0] + ' ' + tl[1] + ' L ' + ll[0] + ' ' + ll[1] + ' L ' + rl[0] + ' ' + rl[1] + ' Z'
              },
              style: {
                fill: 'rgba(232, 179, 57, 0.08)',
                stroke: '#E8B339',
                lineWidth: 1.5,
                lineDash: [4, 4]
              }
            };
          },
          data: [0]
        },
        // 健康散点
        {
          type: 'scatter',
          name: '健康',
          data: goodData,
          symbolSize: 12,
          itemStyle: { color: '#2D7A57', borderColor: '#fff', borderWidth: 2 }
        },
        // 关注散点
        {
          type: 'scatter',
          name: '关注',
          data: warnData,
          symbolSize: 12,
          itemStyle: { color: '#D4A017', borderColor: '#fff', borderWidth: 2 }
        },
        // 风险散点
        {
          type: 'scatter',
          name: '风险',
          data: riskData,
          symbolSize: 12,
          itemStyle: { color: '#B83242', borderColor: '#fff', borderWidth: 2 }
        },
        // 三顶点标签
        {
          type: 'custom',
          renderItem: function(params, api) {
            const labels = [
              { pos: top, text: 'SCOPE' },
              { pos: bl, text: 'TIME' },
              { pos: br, text: 'COST' }
            ];
            return {
              type: 'group',
              children: labels.map(l => {
                const c = api.coord(l.pos);
                return {
                  type: 'text',
                  style: {
                    text: l.text,
                    x: c[0],
                    y: c[1] + (l.pos[1] > 50 ? -14 : 22),
                    textAlign: 'center',
                    fill: '#8A6A14',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 1
                  }
                };
              })
            };
          },
          data: [0]
        }
      ]
    });

      handleResize = () => { if (chart) chart.resize(); };
      window.addEventListener('resize', handleResize);
    };

    if (typeof echarts !== 'undefined') {
      init();
    } else {
      // CDN 异步加载：每 100ms 探测一次，5 秒超时
      const start = Date.now();
      pollId = setInterval(() => {
        if (typeof echarts !== 'undefined') {
          init();
        } else if (Date.now() - start > 5000) {
          clearInterval(pollId);
          pollId = null;
          console.warn('[ProjectTriangle] ECharts 加载超时');
        }
      }, 100);
    }

    return () => {
      if (pollId) { clearInterval(pollId); pollId = null; }
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (chart) { chart.dispose(); chart = null; }
    };
  }, []);

  return (
    <div className="project-triangle">
      <div ref={chartRef} className="triangle-chart"></div>
      <div className="triangle-legend-new">
        <div className="tln-title">项目健康度分布</div>
        <div className="tln-item">
          <span className="tln-dot" style={{ background: '#2D7A57' }}></span>
          <span className="tln-name">健康 · 三角均衡</span>
          <span className="tln-val">6 个项目</span>
        </div>
        <div className="tln-item">
          <span className="tln-dot" style={{ background: '#D4A017' }}></span>
          <span className="tln-name">关注 · 单维度偏离</span>
          <span className="tln-val">5 个项目</span>
        </div>
        <div className="tln-item">
          <span className="tln-dot" style={{ background: '#B83242' }}></span>
          <span className="tln-name">风险 · 多维度失衡</span>
          <span className="tln-val">3 个项目</span>
        </div>
        <div className="tln-foot">
          悬停查看项目名 + 健康度评分<br />
          三顶点 = Scope / Time / Cost
        </div>
      </div>
    </div>
  );
}

// ===== Review 页 =====
function ReviewSection() {
  const d = REVIEW_DATA;

  return (
    <section id="review" className="section">
      <AISkillBar>
        <strong>Review 三件套 Agent</strong> · OKR + 项目 + 人效 一站式
      </AISkillBar>
      <StageTitle num="03" text={d.title} subtitle={d.subtitle} />
      <StageIntro>{d.intro}</StageIntro>
      <AISkillCard name={d.aiSkill.name} value={d.aiSkill.value} />

      {/* Review 三件套 */}
      <div className="review-trio">
        {/* OKR Review */}
        <div className="review-card">
          <div className="review-card-header">
            <div className="review-card-title">{d.trio.okr.title}</div>
            <div className="review-card-subtitle">{d.trio.okr.subtitle}</div>
          </div>
          <div className="quadrants">
            {d.trio.okr.quadrants.map((q, i) => (
              <div key={i} className={`quadrant ${q.type}`}>
                <div className="quadrant-num">{q.num}</div>
                <div className="quadrant-label">{q.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 项目 Review - 三角形动态散点 */}
        <div className="review-card">
          <div className="review-card-header">
            <div className="review-card-title">{d.trio.progress.title}</div>
            <div className="review-card-subtitle">{d.trio.progress.subtitle}</div>
          </div>
          <ProjectTriangle />
        </div>

        {/* 人效 Review */}
        <div className="review-card">
          <div className="review-card-header">
            <div className="review-card-title">{d.trio.efficiency.title}</div>
            <div className="review-card-subtitle">{d.trio.efficiency.subtitle}</div>
          </div>
          {d.trio.efficiency.bars.map((bar, i) => (
            <div key={i} className="efficiency-bar">
              <div className="efficiency-bar-label">
                <span>{bar.label}</span>
                <span className="efficiency-bar-value">{bar.value}%</span>
              </div>
              <div className="efficiency-bar-track">
                <div className="efficiency-bar-fill" style={{ width: `${bar.value}%` }}></div>
              </div>
            </div>
          ))}
          <div className="eval-dimensions">
            <div className="eval-dimensions-title">双向评价维度</div>
            <ul>
              {d.trio.efficiency.dimensions.map((dim, i) => <li key={i}>{dim}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <CompareTable rows={d.compareTable} />
    </section>
  );
}

// ===== 上线结项页 =====
function LaunchSection() {
  const d = LAUNCH_DATA;
  return (
    <section id="launch" className="section">
      <AISkillBar>
        <strong>上线 / 最小运营 / 结项停服 三选一 Agent</strong> · 启动 30s，执行 1-2 周
      </AISkillBar>
      <StageTitle num="04" text={d.title} subtitle={d.subtitle} />
      <StageIntro>{d.intro}</StageIntro>
      <AISkillCard name={d.aiSkill.name} value={d.aiSkill.value} />

      {/* 三路径 */}
      <div className="three-paths">
        {d.paths.map((path, i) => (
          <div key={i} className={`path-card ${path.type}`}>
            <div className="path-badge">{path.badge}</div>
            <h3 className="path-title">{path.title}</h3>
            <p className="path-desc">{path.desc}</p>
            <ul className="path-features">
              {path.features.map((f, j) => <li key={j}>{f}</li>)}
            </ul>
          </div>
        ))}
      </div>

      {/* AI 自动群通知（V8 第五页 2 张并排大卡 · 8/15 04:30 Kitti 锁版） */}
      <div className="ai-notify-grid">
        {d.notifyCards.map((card, i) => (
          <div key={i} className="ai-notify-card">
            <div className="ai-notify-header">
              <div className="notify-icon">
                <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
              </div>
              <div>
                <div className="notify-title">{card.title}</div>
                <div className="notify-sub">{card.sub}</div>
              </div>
            </div>
            <div className="ai-notify-internal-grid">
              <div className="chat-mock">
                <div className="chat-header">
                  <div className="chat-avatar">🤖</div>
                  <div className="chat-name">PMO AI 助手</div>
                  <div className="chat-time">今天 10:30</div>
                </div>
                <div className="chat-body">
                  <div><strong>【项目{card.label}通知】</strong></div>
                  <div style={{ marginTop: 6 }}>
                    项目 <strong>{card.projectName}</strong> 已进入{card.label}{card.label === '上线' ? '阶段，请相关同事配合完成发布检查' : '流程，请相关同事配合完成资产回收'}。
                  </div>
                  <div className="chat-wbs">
                    <div className="chat-wbs-title">📋 {card.checklistTitle}</div>
                    {card.checklistItems.map((item, j) => (
                      <div key={j} className="chat-wbs-item">
                        <span className="check">
                          {item.done ? '✅' : item.doing ? '⏳' : '⬜'}
                        </span>
                        <span style={{ textDecoration: item.done ? 'line-through' : 'none', opacity: item.done ? 0.6 : 1 }}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="wbs-nodes-card">
                <div className="notify-header">
                  <div className="notify-icon" style={{ background: 'var(--bg-amber-tint)' }}>
                    <svg viewBox="0 0 24 24" style={{ fill: 'var(--amber-dark)' }}><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
                  </div>
                  <div>
                    <div className="notify-title">{card.wbsTitle}</div>
                    <div className="notify-sub">{card.wbsSub}</div>
                  </div>
                </div>
                <div className="wbs-nodes-list">
                  {card.wbsNodes.map((node, k) => (
                    <div key={k} className="wbs-node">
                      <div className={`wbs-node-dot ${node.status}`}></div>
                      <div className="wbs-node-text">{node.text}</div>
                      <div className="wbs-node-owner">{node.owner}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <CompareTable rows={d.compareTable} />
    </section>
  );
}

// ===== 资产回收页（V4 阶段 5 视觉 · 8/15 03:28 Kitti 锁版 1:1 复刻） =====
function AssetSection() {
  const d = ASSET_DATA;
  return (
    <section id="asset" className="section">
      <AISkillBar>
        <strong>14 模块回收 Agent</strong> · 项目类型智能裁剪 checklist + 自动匹配接口人 + 实时看板
      </AISkillBar>
      <StageTitle num="05" text={d.title} subtitle={d.subtitle} />
      <StageIntro>{d.intro}</StageIntro>
      <AISkillCard name={d.aiSkill.name} value={d.aiSkill.value} />

      {/* 顶部 4 大统计 */}
      <div className="asset-stats">
        {d.assetStats.map((s, i) => (
          <div key={i} className="asset-stat">
            <div className="asset-stat__num">{s.num}</div>
            <div className="asset-stat__label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* 14 大模块 Checklist */}
      <div className="card mb-32">
        <div className="card__header">
          <div className="card__icon card__icon--amber">📦</div>
          <div className="card__titles">
            <div className="card__title">资产回收 14 大模块 Checklist</div>
            <div className="card__subtitle">AI 按项目类型智能裁剪，自动匹配接口人</div>
          </div>
        </div>
        <div className="card__body">
          <div className="checklist-grid">
            {d.modules.map((m, i) => (
              <div key={i} className="checklist-module">
                <div className="checklist-module__header">
                  <div className="checklist-module__name">{m.name}</div>
                  <div className="checklist-module__count">{m.count}</div>
                </div>
                <div className="checklist-module__owner">接口人：{m.owner}</div>
                <ul className="checklist-module__items">
                  {m.items.slice(0, 4).map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                  {m.items.length > 4 && (
                    <li style={{ color: 'var(--accent-blue)' }}>+{m.items.length - 4} 更多…</li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 回收效果对比（5 项横向卡片） */}
      <div className="card mb-32">
        <div className="card__header">
          <div className="card__icon card__icon--green">比</div>
          <div className="card__titles">
            <div className="card__title">回收效果对比</div>
            <div className="card__subtitle">传统方式 vs AI 加持后</div>
          </div>
        </div>
        <div className="card__body">
          <div className="compare-grid">
            {d.compareItems.map((item, i) => (
              <div key={i} className={'compare-item' + (item.highlight ? ' compare-item--highlight' : '')}>
                <div className="compare-item__label">{item.label}</div>
                <div className="compare-item__old">{item.old}</div>
                <div className="compare-item__new">{item.new}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5 行详细对比表（V10 CompareTable） */}
      <CompareTable rows={d.compareTable} caption="传统方式 vs AI 加持（详细）" />
    </section>
  );
}

// ===== 复盘优化页（V4 阶段 6 视觉 · 8/15 03:28 Kitti 锁版 1:1 复刻） =====
function RetrospectSection() {
  const d = RETROSPECT_DATA;
  return (
    <section id="retrospect" className="section">
      <AISkillBar>
        <strong>4 段式复盘 Agent</strong> · 4 源自动抓数据 · PM 30 分钟校准出稿
      </AISkillBar>
      <StageTitle num="06" text={d.title} subtitle={d.subtitle} />
      <StageIntro>{d.intro}</StageIntro>
      <AISkillCard name={d.aiSkill.name} value={d.aiSkill.value} />

      {/* 4 段式复盘框架 */}
      <div className="card mb-32">
        <div className="card__header">
          <div className="card__icon card__icon--amber">📐</div>
          <div className="card__titles">
            <div className="card__title">4 段式复盘框架</div>
            <div className="card__subtitle">从业务到团队，4 个维度不打架</div>
          </div>
        </div>
        <div className="card__body">
          <div className="four-section">
            {d.fourSections.map((s, i) => (
              <div key={i} className="four-section__item">
                <div className="four-section__num">{s.num}</div>
                <div className="four-section__title">{s.title}</div>
                <div className="four-section__desc">{s.desc}</div>
                <div className="four-section__source">{s.source}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3 个项目复盘案例 */}
      <div className="card mb-32">
        <div className="card__header">
          <div className="card__icon card__icon--blue">📁</div>
          <div className="card__titles">
            <div className="card__title">项目复盘案例</div>
            <div className="card__subtitle">3 个真实项目的复盘实践</div>
          </div>
        </div>
        <div className="card__body">
          <div className="case-grid">
            {d.cases.map((c, i) => (
              <div key={i} className="case-card">
                <div className="case-card__header">
                  <div className="case-card__type">{c.type}</div>
                  <div className="case-card__project">{c.project}</div>
                </div>
                <div className="case-card__body">
                  <div className="case-card__meta">
                    {c.meta.map((m, j) => (
                      <div key={j} className="case-card__meta-item">
                        <strong>{m.value}</strong>
                        {m.label}
                      </div>
                    ))}
                  </div>
                  <ul className="case-card__highlights">
                    {c.highlights.map((h, j) => (
                      <li key={j}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5 行对比表（V10 CompareTable） */}
      <CompareTable rows={d.compareTable} caption="传统方式 vs AI 加持" />
    </section>
  );
}

// ===== 资产复用页（V4 阶段 7 视觉 · 8/15 03:28 Kitti 锁版 1:1 复刻） =====
function ReuseSection() {
  const d = REUSE_DATA;
  return (
    <section id="reuse" className="section">
      <AISkillBar>
        <strong>资产复用 6 步审批 Agent</strong> · 识别 → 评估 → 审批 → 复用 全链路自动化
      </AISkillBar>
      <StageTitle num="07" text={d.title} subtitle={d.subtitle} />
      <StageIntro>{d.intro}</StageIntro>
      <AISkillCard name={d.aiSkill.name} value={d.aiSkill.value} />

      {/* 主流程 + 4 大类资产 + 6 步审批（一张 card 内三个子块） */}
      <div className="card mb-32">
        <div className="card__header">
          <div className="card__icon card__icon--amber">🔗</div>
          <div className="card__titles">
            <div className="card__title">资产复用 4 步主流程</div>
            <div className="card__subtitle">从识别到复用，AI 全链路自动化</div>
          </div>
        </div>
        <div className="card__body">
          {/* 4 步主流程 */}
          <div className="reuse-flow">
            {d.reuseSteps.map((s, i) => (
              <div key={i} className={'reuse-step' + (s.main ? ' reuse-step--main' : '')}>
                <div className="reuse-step__num">{s.num}</div>
                <div className="reuse-step__title">{s.title}</div>
                <div className="reuse-step__desc">{s.desc}</div>
              </div>
            ))}
          </div>

          {/* 4 大类资产（STEP 1 子分支） */}
          <div className="reuse-subblock">
            <div className="reuse-sublabel">STEP 1 · 4 大类可复用资产</div>
            <div className="asset-types">
              {d.assetTypes.map((at, i) => (
                <div key={i} className="asset-type">
                  <div className="asset-type__icon">{at.icon}</div>
                  <div className="asset-type__num">{at.num}</div>
                  <div className="asset-type__name">{at.name}</div>
                  <div className="asset-type__desc">{at.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 6 步审批（STEP 3 子流程） */}
          <div className="reuse-subblock">
            <div className="reuse-sublabel">STEP 3 · 6 步审批推进</div>
            <div className="approval-flow">
              {d.approvalSteps.map((step, i) => (
                <div key={i} className="approval-step">
                  <div className="approval-step__num">STEP {i + 1}</div>
                  <div className="approval-step__name">{step}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4 大数字 */}
      <div className="big-numbers">
        {d.bigNumbers.map((b, i) => (
          <div key={i} className="big-number">
            <div className="big-number__value">{b.value}</div>
            <div className="big-number__label">{b.label}</div>
            <div className="big-number__source">{b.source}</div>
          </div>
        ))}
      </div>

      {/* 传统方式 vs AI 加持（自建表，8/15 23:30 Kitti 改名（原"0→1 到 80% 复用对比"）） */}
      <div className="card mb-32">
        <div className="card__header">
          <div className="card__icon card__icon--green">📈</div>
          <div className="card__titles">
            <div className="card__title">传统方式 vs AI 加持</div>
            <div className="card__subtitle">新项目立项效率对比 · 数据来源：近 12 个月项目统计</div>
          </div>
        </div>
        <div className="card__body">
          <table className="reuse-compare">
            <thead>
              <tr>
                <th>对比维度</th>
                <th>传统方式（从 0 开始）</th>
                <th>资产复用模式</th>
              </tr>
            </thead>
            <tbody>
              {d.reuseCompareRows.map((r, i) => (
                <tr key={i}>
                  <td>{r.dim}</td>
                  <td>{r.traditional}</td>
                  <td>{r.ai}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="site-footer">
        Joyce's PMO 7-Stage AI Workflow · v10.4 &nbsp;·&nbsp; 持续迭代中
      </div>
    </section>
  );
}

// 暴露到全局
Object.assign(window, {
  Sidebar,
  HomeSection,
  InitiationSection,
  MilestoneSection,
  ReviewSection,
  LaunchSection,
  AssetSection,
  RetrospectSection,
  ReuseSection,
  AISkillBar,
  StageTitle,
  StageIntro,
  AISkillCard,
  CompareTable,
});
