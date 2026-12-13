import Link from "next/link";
import { money } from "@/lib/data";
import { ACTION_CAMERAS, ACTION_CAMERA_NOTES, CASINO_NOTES, LOTTERY, OTHER_SPECIALS } from "@/lib/gear";

export const metadata = { title: "特殊アイテム | ROB RUN 攻略ツール（非公式）" };

export default function SpecialsPage() {
  return (
    <>
      <h1>Odd Jobs</h1>
      <p className="sub">売るだけじゃないアイテム。アクションカメラ、宝くじ、カジノのチップなど</p>

      <div className="card">
        <span className="tag y">ACTION CAMERA</span>
        <h2>アクションカメラ：犯罪を撮って売る</h2>
        <p style={{ margin: "0 0 8px" }}>
          持ち歩いて犯罪をすると「映像」がたまっていくカメラ。満タンにすると高く売れる、長く育てる系の金策アイテム。
        </p>
        <table>
          <thead>
            <tr>
              <th>種類</th>
              <th>条件</th>
              <th className="num">必要</th>
              <th className="num">売値</th>
            </tr>
          </thead>
          <tbody>
            {ACTION_CAMERAS.map((c) => (
              <tr key={c.level}>
                <td>
                  <b>{c.level}</b>
                  <div className="muted" style={{ fontSize: 11 }}>
                    {c.rarity}・研究{c.research}・購入{c.buy}
                  </div>
                </td>
                <td style={{ fontSize: 12 }}>{c.notoriety}</td>
                <td className="num">{c.points}pt</td>
                <td className="num cash">
                  {money(c.full)}
                  <div className="muted" style={{ fontSize: 10 }}>
                    途中 {money(c.empty)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="todo" style={{ marginTop: 8 }}>
          {ACTION_CAMERA_NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>

      <div className="cols2">
        <div className="card">
          <span className="tag">LOTTERY</span>
          <h2>宝くじ：売る前に必ず使う</h2>
          <table>
            <tbody>
              <tr>
                <td className="muted">使わずに売る</td>
                <td className="num">{money(LOTTERY.unused)}</td>
              </tr>
              {LOTTERY.prizes.map((p) => (
                <tr key={p.rarity}>
                  <td>当たり券（{p.rarity}）</td>
                  <td className="num cash">{money(p.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="todo" style={{ marginTop: 8 }}>
            {LOTTERY.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <span className="tag r">CASINO</span>
          <h2>カジノのチップとルーレット</h2>
          <ul className="todo">
            {CASINO_NOTES.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card">
        <span className="tag">MISC</span>
        <h2>そのほかの特別なアイテム</h2>
        <table>
          <tbody>
            {OTHER_SPECIALS.map((o) => (
              <tr key={o.name}>
                <td>
                  <b>{o.ja}</b> <span className="muted" style={{ fontSize: 11 }}>{o.name}</span>
                  <div style={{ fontSize: 12 }}>{o.text}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>
          普通の盗品の売値は <Link href="/items">アイテム売値</Link> へ。
        </p>
      </div>
    </>
  );
}
