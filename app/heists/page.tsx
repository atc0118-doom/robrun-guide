import HeistPlanner from "@/components/HeistPlanner";
import Link from "next/link";
import { ALARM_RULES, BIG_JOBS } from "@/lib/heists";

export const metadata = {
  title: "強盗先一覧28か所：儲け・必要な道具・時間",
  description: "ROB RUN の強盗先28か所を、確定額・掘り出し物・必要な道具・開ける時間で比較。銀行の金塊、美術館の卵、警察署の武器庫の手順も。",
};

export default function HeistsPage() {
  return (
    <>
      <h1>The Hit List</h1>
      <p className="sub">強盗先28か所。道具にチェックを入れると、今行ける所がわかります</p>

      <HeistPlanner />

      <h2 className="section">BIG JOBS</h2>
      <p className="muted">専用の道具が要る4つの大仕事。どれも街じゅうに通知が出ます。</p>
      <div className="cols2">
        {BIG_JOBS.map((j) => (
          <div className="card" key={j.name}>
            <span className="tag r">{j.name.toUpperCase()}</span>
            <h2 style={{ marginBottom: 0 }}>{j.ja}</h2>
            <div className="bigprize">{j.prize}</div>
            <div className="muted">{j.prizeNote}</div>
            <ol className="steps">
              {j.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="muted" style={{ margin: 0 }}>
              {j.warn}。
            </p>
          </div>
        ))}
      </div>

      <div className="card">
        <span className="tag">ALARMS</span>
        <h2>警報を鳴らさないコツ</h2>
        <ul className="todo">
          {ALARM_RULES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p style={{ margin: "8px 0 0" }}>
          <Link href="/guides/getaway">捕まりそうになったら →</Link>
        </p>
      </div>
    </>
  );
}
