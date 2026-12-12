"use client";

import { usePlayers } from "@/lib/usePlayers";

function Chart({ data }: { data: { at: number; count: number }[] }) {
  if (data.length < 2) {
    return <p className="muted">ページを開いている間、5分ごとに記録していきます。2回以上たまるとグラフになります。</p>;
  }
  const W = 340;
  const H = 140;
  const pad = 4;
  const xs = data.map((d) => d.at);
  const ys = data.map((d) => d.count);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys) * 0.95;
  const y1 = Math.max(...ys) * 1.05;
  const px = (x: number) => pad + ((x - x0) / Math.max(1, x1 - x0)) * (W - pad * 2);
  const py = (y: number) => H - pad - ((y - y0) / Math.max(1, y1 - y0)) * (H - pad * 2);
  const line = data.map((d, i) => `${i ? "L" : "M"}${px(d.at).toFixed(1)},${py(d.count).toFixed(1)}`).join(" ");
  const area = `${line} L${px(x1).toFixed(1)},${H - pad} L${px(x0).toFixed(1)},${H - pad} Z`;
  const fmt = (t: number) =>
    new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(t);
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block" }}>
        <defs>
          <linearGradient id="pg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#3ff2d7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3ff2d7" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#pg)" />
        <path d={line} fill="none" stroke="#3ff2d7" strokeWidth="2" style={{ filter: "drop-shadow(0 0 4px #3ff2d7)" }} />
      </svg>
      <div className="row muted" style={{ justifyContent: "space-between", fontSize: 11 }}>
        <span>{fmt(x0)}</span>
        <span>
          最低 {Math.min(...ys).toLocaleString()} / 最高 {Math.max(...ys).toLocaleString()}
        </span>
        <span>{fmt(x1)}</span>
      </div>
    </>
  );
}

export default function PlayersPage() {
  const { count, history, error } = usePlayers();
  const recent = history.filter((h) => h.at > Date.now() - 7 * 86400000);
  return (
    <>
      <h1>Who&apos;s In Town</h1>
      <p className="sub">Steam で今 ROB RUN を遊んでいる人数（全世界）</p>

      <div className="card raid">
        <span className="tag y">LIVE</span>
        <div className="label">PLAYERS ONLINE</div>
        <div className="big">{count === null ? (error ? "—" : "…") : count.toLocaleString("en-US")}</div>
        <div className="muted">{error ? "今は取得できません。少し待って開き直してください" : "Steam公式の数値。5分ごとに更新"}</div>
      </div>

      <div className="card">
        <span className="tag">HISTORY</span>
        <h2>この端末で記録した推移（7日間）</h2>
        <Chart data={recent} />
      </div>

      <p className="muted">
        推移はこのページを開いたときだけ記録されます。ずっと記録し続けるにはデータベースが必要なので、欲しくなったら追加します。
      </p>
    </>
  );
}
