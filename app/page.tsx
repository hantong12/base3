"use client";

import { useMemo, useState } from "react";

type MonthRow = {
  month: string;
  robot: { buyers: number; orders: number; amount: number; conversion: number; rank: number; cancellationChats: number; cancellationRecovered: number; cancellationRate: number; reminders: number; reminderRate: number; logisticsOrders: number; logisticsCancelRate: number; };
  human: { buyers: number; orders: number; amount: number; conversion: number; rank: number; response: string; responseSeconds: number; response1m: number; response3m: number; response5m: number; wait: string; cancellationChats: number; cancellationRecovered: number; cancellationRate: number; };
};

const DATA: MonthRow[] = [
  { month: "1月", robot: { buyers: 4175, orders: 972, amount: 61831.98, conversion: 23.28, rank: 75.21, cancellationChats: 28304, cancellationRecovered: 8162, cancellationRate: 28.84, reminders: 4514, reminderRate: 39.65, logisticsOrders: 83318, logisticsCancelRate: 14.25 }, human: { buyers: 5700, orders: 895, amount: 54645.47, conversion: 15.70, rank: 76.83, response: "14分50秒", responseSeconds: 890, response1m: 26.81, response3m: 52.58, response5m: 64.12, wait: "2时10分48秒", cancellationChats: 3321, cancellationRecovered: 1240, cancellationRate: 37.34 } },
  { month: "2月", robot: { buyers: 4022, orders: 898, amount: 63983.61, conversion: 22.33, rank: 68.47, cancellationChats: 22444, cancellationRecovered: 6388, cancellationRate: 28.46, reminders: 3685, reminderRate: 39.48, logisticsOrders: 68414, logisticsCancelRate: 13.86 }, human: { buyers: 5002, orders: 770, amount: 55249.59, conversion: 15.39, rank: 74.49, response: "11分37秒", responseSeconds: 697, response1m: 29.25, response3m: 55.40, response5m: 66.69, wait: "1时48分08秒", cancellationChats: 2948, cancellationRecovered: 1078, cancellationRate: 36.57 } },
  { month: "3月", robot: { buyers: 5234, orders: 1136, amount: 69669.66, conversion: 21.70, rank: 62.75, cancellationChats: 24728, cancellationRecovered: 6541, cancellationRate: 26.45, reminders: 4140, reminderRate: 42.44, logisticsOrders: 85775, logisticsCancelRate: 13.52 }, human: { buyers: 5504, orders: 796, amount: 50824, conversion: 14.46, rank: 69.17, response: "19分20秒", responseSeconds: 1160, response1m: 28.89, response3m: 55.53, response5m: 67.38, wait: "1时49分38秒", cancellationChats: 2721, cancellationRecovered: 876, cancellationRate: 32.19 } },
  { month: "4月", robot: { buyers: 6401, orders: 1318, amount: 90831.58, conversion: 20.59, rank: 73.18, cancellationChats: 24268, cancellationRecovered: 6325, cancellationRate: 26.06, reminders: 3870, reminderRate: 40.96, logisticsOrders: 89422, logisticsCancelRate: 14.63 }, human: { buyers: 6534, orders: 890, amount: 61040.71, conversion: 13.62, rank: 71.41, response: "19分15秒", responseSeconds: 1155, response1m: 26.34, response3m: 52.32, response5m: 64.06, wait: "2时26分05秒", cancellationChats: 2603, cancellationRecovered: 873, cancellationRate: 33.54 } },
  { month: "5月", robot: { buyers: 8678, orders: 1630, amount: 121422.87, conversion: 18.78, rank: 64.38, cancellationChats: 32994, cancellationRecovered: 8588, cancellationRate: 26.03, reminders: 5188, reminderRate: 42.42, logisticsOrders: 117741, logisticsCancelRate: 14.49 }, human: { buyers: 8677, orders: 965, amount: 72154.31, conversion: 11.12, rank: 57.49, response: "17分14秒", responseSeconds: 1034, response1m: 22.87, response3m: 45.62, response5m: 55.96, wait: "2时15分28秒", cancellationChats: 3489, cancellationRecovered: 1066, cancellationRate: 30.55 } },
  { month: "6月", robot: { buyers: 8754, orders: 1638, amount: 105926.99, conversion: 18.71, rank: 63.59, cancellationChats: 31312, cancellationRecovered: 8128, cancellationRate: 25.96, reminders: 4592, reminderRate: 36.45, logisticsOrders: 108793, logisticsCancelRate: 14.89 }, human: { buyers: 8849, orders: 1025, amount: 65311.76, conversion: 11.58, rank: 58.49, response: "26分41秒", responseSeconds: 1601, response1m: 21.45, response3m: 43.50, response5m: 54.00, wait: "2时16分26秒", cancellationChats: 3672, cancellationRecovered: 1074, cancellationRate: 29.25 } },
  { month: "7月", robot: { buyers: 10202, orders: 2019, amount: 132234.84, conversion: 19.79, rank: 71.48, cancellationChats: 35001, cancellationRecovered: 9514, cancellationRate: 27.18, reminders: 5929, reminderRate: 37.49, logisticsOrders: 124641, logisticsCancelRate: 13.37 }, human: { buyers: 9637, orders: 1113, amount: 75534.59, conversion: 11.55, rank: 58.79, response: "20分16秒", responseSeconds: 1216, response1m: 19.64, response3m: 41.63, response5m: 52.73, wait: "2时06分29秒", cancellationChats: 3807, cancellationRecovered: 1134, cancellationRate: 29.79 } },
];

const MONTH_NOTES = [
  { tag: "高效开局", title: "机器人转化率处于高位", text: "机器人转化率 23.28%，比人工高 7.58 个百分点；人工弃单挽回率则高出机器人 8.50 个百分点。" },
  { tag: "人工最佳", title: "人工响应速度达到阶段最佳", text: "平均响应 11分37秒、1分钟响应率 29.25%，均为 1—7 月最优。" },
  { tag: "催付高点", title: "机器人催付效率触顶", text: "催付后付款率 42.44%，为七个月最高；人工 5 分钟响应率也达到最高 67.38%。" },
  { tag: "规模扩张", title: "机器人接待开始加速", text: "机器人接待量环比增长 22.3%，成交金额首次突破 9 万元，但人工等待时长升至阶段高位。" },
  { tag: "结构切换", title: "机器人接待量追平人工", text: "两者接待量几乎持平，但机器人带来 1,630 个下单买家，是人工的 1.69 倍。" },
  { tag: "响应承压", title: "人工服务速度明显下滑", text: "平均响应时长延长至 26分41秒，1分钟响应率降至 21.45%；机器人催付效率同步回落。" },
  { tag: "规模新高", title: "机器人规模与产出双创新高", text: "机器人接待 10,202 人、促成下单 2,019 人；转化优势扩大到 8.24 个百分点。" },
];

const fmt = (n: number) => new Intl.NumberFormat("zh-CN").format(n);
const money = (n: number) => `¥${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(n)}`;
const pct = (n: number) => `${n.toFixed(2)}%`;

function TrendChart() {
  const width = 720, height = 260, padX = 38, padY = 30, min = 8, max = 25;
  const x = (i: number) => padX + (i * (width - padX * 2)) / (DATA.length - 1);
  const y = (v: number) => height - padY - ((v - min) / (max - min)) * (height - padY * 2);
  const points = (key: "robot" | "human") => DATA.map((d, i) => `${x(i)},${y(d[key].conversion)}`).join(" ");
  return <div className="chart-wrap" aria-label="机器人与人工接待转化率趋势图"><svg viewBox={`0 0 ${width} ${height}`} role="img">
    {[10, 15, 20, 25].map((v) => <g key={v}><line x1={padX} x2={width - padX} y1={y(v)} y2={y(v)} className="grid-line" /><text x={0} y={y(v) + 4} className="axis-text">{v}%</text></g>)}
    <polyline points={points("robot")} className="line robot-line" /><polyline points={points("human")} className="line human-line" />
    {DATA.map((d, i) => <g key={d.month}><circle cx={x(i)} cy={y(d.robot.conversion)} r="5" className="dot robot-dot" /><circle cx={x(i)} cy={y(d.human.conversion)} r="5" className="dot human-dot" /><text x={x(i)} y={height - 4} textAnchor="middle" className="axis-text">{d.month}</text></g>)}
  </svg></div>;
}

function VolumeBars() {
  const max = Math.max(...DATA.flatMap((d) => [d.robot.buyers, d.human.buyers]));
  return <div className="bar-list">{DATA.map((d) => <div className="bar-row" key={d.month}><span className="bar-month">{d.month}</span><div className="bar-track"><span className="bar robot-bar" style={{ width: `${(d.robot.buyers / max) * 100}%` }}><b>{fmt(d.robot.buyers)}</b></span></div><div className="bar-track"><span className="bar human-bar" style={{ width: `${(d.human.buyers / max) * 100}%` }}><b>{fmt(d.human.buyers)}</b></span></div></div>)}</div>;
}

function Metric({ label, value, note, tone = "neutral" }: { label: string; value: string; note: string; tone?: "robot" | "human" | "neutral" }) {
  return <article className={`metric-card ${tone}`}><div className="metric-top"><span>{label}</span><i /></div><strong>{value}</strong><p>{note}</p></article>;
}

export default function Home() {
  const [selected, setSelected] = useState(6);
  const [view, setView] = useState<"reception" | "afterSales">("reception");
  const row = DATA[selected];
  const totals = useMemo(() => DATA.reduce((a, d) => ({ robotBuyers: a.robotBuyers + d.robot.buyers, humanBuyers: a.humanBuyers + d.human.buyers, robotOrders: a.robotOrders + d.robot.orders, humanOrders: a.humanOrders + d.human.orders, robotAmount: a.robotAmount + d.robot.amount, humanAmount: a.humanAmount + d.human.amount }), { robotBuyers: 0, humanBuyers: 0, robotOrders: 0, humanOrders: 0, robotAmount: 0, humanAmount: 0 }), []);

  return <main>
    <header className="topbar"><div className="brand"><span className="brand-mark">LY</span><span>Customer Ops</span></div><div className="period"><span className="live-dot" />2026年1月—7月</div></header>
    <section className="hero shell"><div className="eyebrow">跨境电商 · 客服运营复盘</div><div className="hero-grid"><div><h1>AI 客服增长提速，<br /><em>服务效率进入<br />再平衡期</em></h1><p>机器人接待规模在 7 月反超人工，七个月促成下单量比人工高 48.9%。与此同时，机器人与人工转化率均较年初回落，人工响应效率是当前最明确的优化抓手。</p></div><div className="hero-stat"><span>机器人接待量增长</span><strong>+144.4%</strong><small>1月 4,175 → 7月 10,202</small><div className="spark-bars">{DATA.map((d, i) => <i key={d.month} style={{ height: `${32 + (d.robot.buyers / 10202) * 62}%`, opacity: .34 + i * .1 }} />)}</div></div></div><div className="summary-strip"><div><span>机器人累计接待</span><strong>{fmt(totals.robotBuyers)}</strong><small>人次</small></div><div><span>人工累计接待</span><strong>{fmt(totals.humanBuyers)}</strong><small>人次</small></div><div><span>机器人促成下单</span><strong>{fmt(totals.robotOrders)}</strong><small>+48.9% vs 人工</small></div><div><span>机器人贡献成交额</span><strong>{money(totals.robotAmount)}</strong><small>+48.6% vs 人工</small></div></div></section>

    <section className="shell section"><div className="section-head"><div><span className="section-index">01</span><h2>七个月核心判断</h2></div><p>从规模、效率与协同三个角度识别运营信号</p></div><div className="insight-grid">
      <article className="insight feature robot-insight"><span>增长引擎</span><h3>机器人从“辅助接待”走向“主力承接”</h3><p>5 月接待量已与人工持平，7 月进一步反超 565 人；同期机器人下单买家数达到人工的 1.81 倍。</p><div className="big-number">1.81<span>×</span></div></article>
      <article className="insight"><span>效率预警</span><h3>规模增长没有转化成同比例的转化提升</h3><p>机器人转化率从 23.28% 降至 19.79%，人工从 15.70% 降至 11.55%。流量结构与回复质量需要同步复盘。</p><div className="delta-row"><b>机器人</b><em>−3.49pp</em><b>人工</b><em>−4.15pp</em></div></article>
      <article className="insight dark-insight"><span>人工服务</span><h3>1分钟响应率连续四个月下滑</h3><p>2 月达到 29.25% 后一路下降至 7 月的 19.64%；6 月平均响应时长一度升至 26分41秒。</p><div className="mini-progress"><i style={{ width: "67%" }} /></div></article>
      <article className="insight"><span>人机协同</span><h3>机器人覆盖广，人工挽回更精准</h3><p>机器人承担约 9 倍弃单沟通量；人工挽回率每月仍高于机器人，适合聚焦高价值、复杂或高意向会话。</p><div className="badge-row"><b>机器人大规模触达</b><b>人工高质量补位</b></div></article>
    </div></section>

    <section className="shell section"><div className="section-head split"><div><span className="section-index">02</span><h2>表现趋势</h2></div><div className="segmented" role="tablist" aria-label="表现趋势视图"><button className={view === "reception" ? "active" : ""} onClick={() => setView("reception")} role="tab">售前接待</button><button className={view === "afterSales" ? "active" : ""} onClick={() => setView("afterSales")} role="tab">售后协同</button></div></div>
      {view === "reception" ? <div className="trend-grid"><article className="panel chart-panel"><div className="panel-head"><div><span>接待转化率</span><h3>机器人保持稳定领先</h3></div><div className="legend"><i className="robot-key" />机器人<i className="human-key" />人工</div></div><TrendChart /><p className="chart-note">7 月机器人转化率领先人工 <b>8.24 个百分点</b>，为七个月最大差距。</p></article><article className="panel volume-panel"><div className="panel-head"><div><span>月度接待量</span><h3>5 月成为交叉点</h3></div></div><VolumeBars /><div className="bar-legend"><span><i className="robot-key" />机器人</span><span><i className="human-key" />人工</span></div></article></div>
      : <div className="after-grid"><article className="panel after-feature"><span className="overline">弃单沟通 · {row.month}</span><h3>机器人覆盖 <b>{fmt(row.robot.cancellationChats)}</b> 单，人工精细跟进 <b>{fmt(row.human.cancellationChats)}</b> 单</h3><div className="coverage-visual"><div><i style={{ width: "100%" }} /><span>机器人覆盖</span><b>{pct(row.robot.cancellationRate)} 挽回率</b></div><div><i style={{ width: `${(row.human.cancellationChats / row.robot.cancellationChats) * 100}%` }} /><span>人工覆盖</span><b>{pct(row.human.cancellationRate)} 挽回率</b></div></div><p>人工挽回率更高，但覆盖规模有限。建议机器人完成首轮标准化触达后，按订单价值和买家意向将高优先级会话转人工。</p></article><div className="after-stack"><Metric tone="robot" label="催付后付款率" value={pct(row.robot.reminderRate)} note={`${row.month}共催付 ${fmt(row.robot.reminders)} 单`} /><Metric tone="robot" label="物流呵护后弃单率" value={pct(row.robot.logisticsCancelRate)} note={`${row.month}覆盖 ${fmt(row.robot.logisticsOrders)} 个订单`} /><Metric tone="human" label="人工弃单挽回率" value={pct(row.human.cancellationRate)} note={`成功挽回 ${fmt(row.human.cancellationRecovered)} 单`} /></div></div>}
    </section>

    <section className="month-section"><div className="shell"><div className="section-head light"><div><span className="section-index">03</span><h2>逐月表现拆解</h2></div><p>点击月份查看机器人与人工的完整对比</p></div><div className="month-tabs" role="tablist">{DATA.map((d, i) => <button role="tab" aria-selected={selected === i} className={selected === i ? "active" : ""} onClick={() => setSelected(i)} key={d.month}>{d.month}</button>)}</div><div className="month-detail"><div className="month-story"><span>{MONTH_NOTES[selected].tag}</span><h3>{MONTH_NOTES[selected].title}</h3><p>{MONTH_NOTES[selected].text}</p><div className="month-rank"><div><small>机器人行业排名</small><b>领先 {row.robot.rank}% 同行</b></div><div><small>人工行业排名</small><b>领先 {row.human.rank}% 同行</b></div></div></div><div className="compare-table" role="table" aria-label={`${row.month}机器人和人工表现对比`}><div className="compare-row compare-head" role="row"><span>指标</span><b className="robot-text">机器人</b><b className="human-text">人工</b><span>差异</span></div><div className="compare-row" role="row"><span>接待买家</span><b>{fmt(row.robot.buyers)}</b><b>{fmt(row.human.buyers)}</b><em>{row.robot.buyers >= row.human.buyers ? "+" : ""}{fmt(row.robot.buyers - row.human.buyers)}</em></div><div className="compare-row" role="row"><span>接待后下单</span><b>{fmt(row.robot.orders)}</b><b>{fmt(row.human.orders)}</b><em>+{fmt(row.robot.orders - row.human.orders)}</em></div><div className="compare-row" role="row"><span>成交金额</span><b>{money(row.robot.amount)}</b><b>{money(row.human.amount)}</b><em>+{money(row.robot.amount - row.human.amount).replace("¥-", "−¥")}</em></div><div className="compare-row" role="row"><span>接待转化率</span><b>{pct(row.robot.conversion)}</b><b>{pct(row.human.conversion)}</b><em>+{(row.robot.conversion - row.human.conversion).toFixed(2)}pp</em></div><div className="compare-row muted-row" role="row"><span>人工平均响应</span><b>—</b><b>{row.human.response}</b><em>{row.human.response1m.toFixed(2)}% ≤1分钟</em></div></div></div></div></section>

    <section className="shell section"><div className="section-head"><div><span className="section-index">04</span><h2>运营动作建议</h2></div><p>按影响优先级排序</p></div><div className="action-list"><article><span>01</span><div><b>先修复人工响应 SLA</b><p>重点排查 5—7 月排班、分配和峰值会话，建议将 1 分钟响应率恢复至 25% 以上，并把平均响应压回 15 分钟以内。</p></div><em>高优先级</em></article><article><span>02</span><div><b>拆解机器人转化率下滑原因</b><p>按站点、平台、意图和 SKU 分层对比 1—2 月与 5—7 月，定位是流量结构变化、答案命中下降，还是复杂问题占比提升。</p></div><em>高优先级</em></article><article><span>03</span><div><b>建立弃单“机器人首触达 + 人工二次挽回”队列</b><p>机器人保证规模覆盖，人工优先承接高客单、退款退货、强购买意向等高潜会话，放大人工挽回率优势。</p></div><em>协同优化</em></article><article><span>04</span><div><b>复制 3 月 / 5 月催付策略</b><p>对比催付执行时间、站点覆盖和话术版本，找出付款率超过 42% 的组合，修复 6—7 月效率回落。</p></div><em>增长机会</em></article></div></section>
    <footer className="footer"><div className="shell"><p>数据来源：客户健康指标看板 · 统计周期：2026年1月1日—7月31日</p><p>接待后下单按接待后 48 小时内下单统计；跨月数据按各国家对应时区汇总。</p></div></footer>
  </main>;
}
