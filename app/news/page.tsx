import { NEWS } from "@/lib/content";

export const metadata = { title: "アップデート情報 | ROB RUN 攻略ツール（非公式）" };

export default function NewsPage() {
  return (
    <>
      <h1>Word on the Street</h1>
      <p className="sub">ROB RUN のアップデート情報（新しい順）。公式の告知は Steam のニュースが確実です。</p>
      {NEWS.map((n, i) => (
        <div className="card" key={n.date + n.title}>
          <span className={"tag " + (i === 0 ? "y" : "")}>{n.date.replace(/-/g, ".")}</span>
          <h2>{n.title}</h2>
          <ul className="todo">
            {n.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
