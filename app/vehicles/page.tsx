import { money } from "@/lib/data";
import { CARS, CAR_NOTES, OTHER_VEHICLES, RENTAL } from "@/lib/arsenal";

export const metadata = { title: "車両一覧 | ROB RUN 攻略ツール（非公式）" };

function Bar({ v, label }: { v: number; label: string }) {
  return (
    <div className="statbar">
      <span>{label}</span>
      <div className="bar">
        <div style={{ width: `${v}%` }} />
      </div>
      <b>{v}</b>
    </div>
  );
}

export default function VehiclesPage() {
  return (
    <>
      <h1>The Garage</h1>
      <p className="sub">無料のレンタカーと、買える車7台・ヘリ・パトカー</p>

      <div className="card rental">
        <span className="tag y">RENTAL</span>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 26, letterSpacing: "0.04em", margin: 0 }}>レンタカー</h2>
          <span className="big cash" style={{ fontSize: 30 }}>
            FREE
          </span>
        </div>
        <div className="muted">借りる場所：{RENTAL.where}</div>
        <ul className="todo" style={{ marginTop: 8 }}>
          {RENTAL.rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>

      <h2 className="section">FOR SALE</h2>
      <div className="cols2">
        {[...CARS]
          .sort((a, b) => a.buy - b.buy)
          .map((c) => (
            <div className="card" key={c.name}>
              <span className="tag">{c.role}</span>
              <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 26, letterSpacing: "0.04em", marginBottom: 6 }}>{c.name}</h2>
              <Bar v={c.speed} label="最高速" />
              <Bar v={c.accel} label="加速" />
              <Bar v={c.handling} label="ハンドリング" />
              <table style={{ marginTop: 6 }}>
                <tbody>
                  <tr>
                    <td className="muted">トランク / カーゴ枠</td>
                    <td className="num">
                      {c.trunk}段 / {c.cargo}枠
                    </td>
                  </tr>
                  <tr>
                    <td className="muted">研究費</td>
                    <td className="num">{money(c.research)}</td>
                  </tr>
                  <tr>
                    <td className="muted">値段</td>
                    <td className="num cash">{money(c.buy)}</td>
                  </tr>
                  <tr>
                    <td className="muted">先に必要な車</td>
                    <td className="num">{c.req}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ))}
      </div>

      <h2 className="section">OTHER RIDES</h2>
      <div className="cols2">
        {OTHER_VEHICLES.map((v) => (
          <div className="card" key={v.name}>
            <span className="tag">{v.kind}</span>
            <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 26, letterSpacing: "0.04em", marginBottom: 2 }}>{v.name}</h2>
            <div className="cash" style={{ fontSize: 13 }}>
              {v.price}
            </div>
            <ul className="todo" style={{ marginTop: 6 }}>
              {v.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="card">
        <span className="tag y">RULES OF THE ROAD</span>
        <ul className="todo">
          {CAR_NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
