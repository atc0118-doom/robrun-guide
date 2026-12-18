import { money } from "@/lib/data";
import CarArt, { bodyLabel } from "@/components/CarArt";
import { CARS, CAR_NOTES, CAR_PARTS, CUSTOM_NOTES, OTHER_VEHICLES, PART_GROUPS, CarPart, RENTAL } from "@/lib/arsenal";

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
      <p className="sub">無料のレンタカー、買える車7台、パーツとカスタム、ヘリ・パトカー</p>

      <div className="card rental">
        <span className="tag y">RENTAL</span>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 26, letterSpacing: "0.04em", margin: 0 }}>{RENTAL.name}</h2>
            <div className="muted" style={{ fontSize: 12 }}>
              レンタカー
            </div>
          </div>
          <span className="big cash" style={{ fontSize: 30 }}>
            FREE
          </span>
        </div>
        <CarArt body={RENTAL.body} color="var(--sodium)" />
        <div className="muted">{bodyLabel(RENTAL.body)}・借りる場所：{RENTAL.where}</div>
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
              {c.body && <CarArt body={c.body} />}
              <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 26, letterSpacing: "0.04em", marginBottom: 0 }}>{c.name}</h2>
              {c.body && (
                <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
                  {bodyLabel(c.body)}
                </div>
              )}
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
                    <td className="muted">拡張パーツの枠</td>
                    <td className="num">
                      バッグ {c.bagSlots} / ラック {c.rackSlots}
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

      <h2 className="section">PARTS & CUSTOM</h2>
      <div className="cols2">
        {(Object.keys(PART_GROUPS) as CarPart["group"][]).map((g) => (
          <div className="card" key={g}>
            <span className="tag">{PART_GROUPS[g]}</span>
            <table>
              <thead>
                <tr>
                  <th>パーツ</th>
                  <th className="num">研究</th>
                  <th className="num">値段</th>
                </tr>
              </thead>
              <tbody>
                {CAR_PARTS.filter((p) => p.group === g).map((p) => (
                  <tr key={p.name}>
                    <td>
                      <b>{p.name}</b>
                      <div className="muted" style={{ fontSize: 11 }}>
                        {p.effect}・区域{"I".repeat(p.tier)}
                      </div>
                    </td>
                    <td className="num">{money(p.research)}</td>
                    <td className="num cash">{money(p.buy)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <div className="card">
        <span className="tag y">GARAGE TIPS</span>
        <ul className="todo">
          {CUSTOM_NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>

      <h2 className="section">OTHER RIDES</h2>
      <div className="cols2">
        {OTHER_VEHICLES.map((v) => (
          <div className="card" key={v.name}>
            <span className="tag">{v.kind}</span>
            {v.body && <CarArt body={v.body} />}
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
