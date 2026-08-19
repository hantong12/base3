"use client";

import type { CSSProperties } from "react";

const months = [
  { month: "1月", orders: 55234, amount: 1944206.66, messages: 16354 },
  { month: "2月", orders: 49833, amount: 1687189.64, messages: 13356 },
  { month: "3月", orders: 52901, amount: 1869514.12, messages: 14475 },
  { month: "4月", orders: 58599, amount: 1918568.53, messages: 15710 },
  { month: "5月", orders: 110039, amount: 3106461.51, messages: 18830 },
  { month: "6月", orders: 80986, amount: 2515983.09, messages: 21552 },
  { month: "7月", orders: 65605, amount: 1963773.61, messages: 13851 },
];

const checks = [
  { name: "非乐聊人工接待占比", value: "0.77%", rule: "≤ 10%", pass: true },
  { name: "机器人接待售前买家占比", value: "66.50%", rule: "≥ 50%", pass: true },
  { name: "机器人与人工售前转化率差", value: "+14.22pp", rule: "≥ 0", pass: true },
  { name: "转化优势占人工转化率比例", value: "117.81%", rule: "≥ 10%", pass: true },
  { name: "机器人弃单沟通率", value: "76.61%", rule: "≥ 50%", pass: true },
  { name: "非 COD 催付开启占比", value: "88.59%", rule: "≥ 80%", pass: true },
  { name: "催付订单覆盖占比", value: "91.59%", rule: "≥ 80%", pass: true },
  { name: "物流呵护订单占比", value: "93.58%", rule: "≥ 80%", pass: true },
  { name: "沟通与未沟通弃单挽回率差", value: "−12.61pp", rule: "≥ 0", pass: false },
];

const maxOrders = Math.max(...months.map((item) => item.orders));
const n = (value: number) => new Intl.NumberFormat("zh-CN").format(value);
const money = (value: number) => new Intl.NumberFormat("zh-CN", { style: "currency", currency: "CNY", minimumFractionDigits: 2 }).format(value);

function Icon({ name }: { name: "check" | "alert" | "spark" | "arrow" }) {
  const paths = {
    check: <path d="m5 12 4 4L19 6" />,
    alert: <><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.7 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/></>,
    spark: <><path d="m12 3 1.5 4.4L17 9l-4.5 1.6L11 15l-1.5-4.4L5 9l4.5-1.6L11 3Z"/><path d="m19 14 .7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7L19 14Z"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  };
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function Home() {
  return (
    <main>
      <nav className="topbar">
        <a className="brand" href="#top"><span className="brand-mark">H</span><span><b>客户健康报告</b><small>Customer Success Intelligence</small></span></a>
        <div className="top-actions"><span className="fresh"><i/>数据已核对</span><button onClick={() => window.print()}>打印 / 导出 PDF</button></div>
      </nav>

      <div className="page" id="top">
        <header className="hero">
          <div className="hero-copy"><span className="eyebrow">ORG 6952 · 经营健康诊断</span><h1>瀚什博壹<span>(hans)</span></h1><p>统计周期：2026年1月1日—7月31日</p><div className="tags"><span>企业版</span><span>运营：郑昀鹏、小志</span><span>销售：谭勇</span></div></div>
          <div className="score"><span className="risk"><Icon name="alert"/>异常</span><strong>8<small>/ 9</small></strong><p>核心健康指标达标</p><em>需优先处理 1 项风险</em></div>
        </header>

        <section className="kpis" aria-label="核心指标">
          <article className="kpi mint"><span>周期订单总数</span><strong>473,197</strong><p><b>口径一致</b> 与月度明细合计相同</p></article>
          <article className="kpi"><span>机器人售前接待占比</span><strong>66.50%</strong><p><b>达标</b> 高于健康线 16.50pp</p></article>
          <article className="kpi"><span>机器人售前转化优势</span><strong>+14.22<small>pp</small></strong><p><b>显著领先</b> 优势占人工转化 117.81%</p></article>
          <article className="kpi danger"><span>弃单挽回率差</span><strong>−12.61<small>pp</small></strong><p><b>未达标</b> 沟通组低于未沟通组</p></article>
        </section>

        <section className="summary"><div className="summary-icon"><Icon name="spark"/></div><div><span>本期结论</span><h2>转化表现强，弃单挽回是唯一核心短板</h2><p>机器人售前转化率较人工高 14.22 个百分点，自动化覆盖也处于健康区间；但弃单沟通后的挽回率比未沟通订单低 12.61 个百分点，需要优先优化沟通对象、时机与策略。</p></div></section>

        <section className="section">
          <div className="heading"><div><span>01 / HEALTH CHECK</span><h2>健康指标检查</h2></div><div className="legend"><i className="ok"/>达标 8 <i className="no"/>异常 1</div></div>
          <div className="check-table"><div className="table-head"><span>指标</span><span>本期值</span><span>健康标准</span><span>状态</span></div>{checks.map((item) => <div className={`check-row ${item.pass ? "" : "failed"}`} key={item.name}><span>{item.name}</span><strong>{item.value}</strong><em>{item.rule}</em><b className={item.pass ? "pass" : "fail"}><Icon name={item.pass ? "check" : "alert"}/>{item.pass ? "达标" : "异常"}</b></div>)}</div>
        </section>

        <section className="section trend-layout">
          <div className="trend-card">
            <div className="heading compact"><div><span>02 / MONTHLY TREND</span><h2>1—7月订单趋势</h2></div><div className="total">累计 <b>473,197</b> 单</div></div>
            <div className="chart" aria-label="2026年1至7月订单量柱状图">{months.map((item) => <div className="bar-item" key={item.month}><span>{n(item.orders)}</span><div className="bar-track"><i style={{ height: `${Math.max(8, item.orders / maxOrders * 100)}%` }}/></div><b>{item.month}</b></div>)}</div>
            <div className="trend-callout"><Icon name="arrow"/><p><b>5月订单环比增长 87.8%</b>，达到 110,039 单峰值；6月和7月分别回落 26.4% 与 19.0%，建议检查活动结束后的流量承接与复购。</p></div>
          </div>
          <aside className="period-card"><span>周期经营汇总</span><div><small>订单金额</small><strong>¥15,005,697.16</strong></div><div><small>买家咨询消息</small><strong>114,128</strong></div><div><small>单均咨询消息</small><strong>0.24</strong></div><div><small>月均订单</small><strong>67,600</strong></div></aside>
        </section>

        <section className="section">
          <div className="heading"><div><span>03 / MONTHLY DETAIL</span><h2>分月经营明细</h2></div></div>
          <div className="month-table"><div className="month-head"><span>月份</span><span>订单量</span><span>环比</span><span>订单金额</span><span>咨询消息</span></div>{months.map((item, index) => { const change = index === 0 ? null : (item.orders / months[index - 1].orders - 1) * 100; return <div className={item.month === "5月" ? "peak month-row" : "month-row"} key={item.month}><b>{item.month}{item.month === "5月" && <small>峰值</small>}</b><strong>{n(item.orders)}</strong><span className={change !== null && change < 0 ? "down" : "up"}>{change === null ? "—" : `${change > 0 ? "+" : ""}${change.toFixed(1)}%`}</span><span>{money(item.amount)}</span><span>{n(item.messages)}</span></div>})}</div>
        </section>

        <section className="section">
          <div className="heading"><div><span>04 / AUTOMATION</span><h2>自动化覆盖与使用深度</h2></div></div>
          <div className="coverage-grid">{[
            ["88.59%","非 COD 催付开启","高于健康线 8.59pp"],
            ["91.59%","催付订单覆盖","高于健康线 11.59pp"],
            ["93.58%","物流呵护覆盖","高于健康线 13.58pp"],
            ["76.61%","机器人弃单沟通","触达充足，效果待优化"],
          ].map(([value,label,note]) => <article key={label}><strong>{value}</strong><h3>{label}</h3><div className="progress"><i style={{ width:value }}/></div><p>{note}</p></article>)}</div>
          <div className="usage"><div><strong>2</strong><span>近7日登录客服数</span></div><div><strong>19,503</strong><span>官方自动回复消息</span></div><div><strong>0</strong><span>外部 API 消息</span></div><div><strong>0.77%</strong><span>非乐聊人工接待</span></div></div>
        </section>

        <section className="section learning"><div className="learning-copy"><span>SELF-LEARNING</span><h2>模型自学习已开启，知识启用率 54.0%</h2><p>累计提交 513 条知识，已启用 277 条。启用效率高于上一版报告客户，但仍有 236 条知识未启用，建议按高频问题和高转化场景建立周度审核节奏。</p><div className="learning-stats"><div><strong>513</strong><small>累计提交知识</small></div><div><strong>277</strong><small>累计启用知识</small></div><div><strong>236</strong><small>待审核 / 未启用</small></div></div></div><div className="donut" style={{"--value":"54%"} as CSSProperties}><div><strong>54.0%</strong><span>知识启用率</span></div></div></section>

        <section className="section">
          <div className="heading"><div><span>05 / ACTION PLAN</span><h2>下一步运营建议</h2></div></div>
          <div className="actions"><article><span>01</span><div><h3>拆解弃单挽回负差值</h3><p>按站点、订单金额、取消原因和沟通时间分层，定位 −12.61pp 的主要损失来源。</p></div></article><article><span>02</span><div><h3>重写机器人挽回策略</h3><p>机器人沟通后的弃单挽回率比人工高 1.21pp，说明执行能力不弱；重点应优化沟通对象筛选与话术，而非简单增加触达。</p></div></article><article><span>03</span><div><h3>复盘5月峰值与7月回落</h3><p>提炼5月流量与活动打法，同时检查6—7月订单连续下降是否来自投放、站点结构或季节性因素。</p></div></article></div>
        </section>

        <section className="context"><div><span>客户生命周期</span><strong>创建于 2022-09-22</strong><small>服务到期：2026-11-29 · 超过90天到期</small></div><div><span>近12个月经营背景</span><strong>688,044 单</strong><small>订单金额 ¥22,537,269.63 · 买家咨询 179,118 条</small></div></section>
        <aside className="note"><strong>数据口径说明</strong><p>报告数据来自客户健康指标看板。1—7月订单明细合计为 473,197 单，与主健康看板完全一致；月度订单金额合计为 ¥15,005,697.16，咨询消息合计 114,128 条。近12个月数据为滚动背景口径，不纳入本期健康指标计算。</p></aside>
        <footer><span>客户健康指标汇总 · ORG 6952</span><span>生成日期：2026-08-18</span></footer>
      </div>
    </main>
  );
}
