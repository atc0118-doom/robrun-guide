import { money } from "@/lib/data";
import { RARITY } from "@/lib/items";
import { ID_CARDS, KEYCARDS, KEY_RULES, KeyRow, ROOM_KEYS, SAFE_KEYS } from "@/lib/loot";

export const metadata = { title: "鍵とカード | ROB RUN 攻略ツール（非公式）" };

function KeyTable({ rows, showRarity }: { rows: KeyRow[]; showRarity?: boolean }) {
  return (
    <table>
      <thead>
        <tr>
          <th>場所</th>
          <th>開けられる所</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((k) => (
          <tr key={k.district + k.place}>
            <td>
              <b style={showRarity && k.rarity ? { color: RARITY[k.rarity].color } : undefined}>{k.place}</b>
              <div className="muted" style={{ fontSize: 11 }}>
                {k.district}
                {k.price ? `・売値 ${money(k.price)}` : ""}
              </div>
            </td>
            <td style={{ fontSize: 13 }}>{k.opens}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function KeysPage() {
  return (
    <>
      <h1>Key Ring</h1>
      <p className="sub">全33種の鍵とカード。拾った鍵がどこの何を開けるのか</p>

      <div className="card">
        <span className="tag y">FRONT DESK</span>
        <h2>使う前に</h2>
        <ul className="todo">
          {KEY_RULES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>

      <div className="cols2">
        <div className="card">
          <span className="tag">SAFE KEYS</span>
          <h2>金庫の鍵（14）</h2>
          <p className="muted" style={{ margin: "0 0 6px", fontSize: 12 }}>
            どれもアンコモン。その建物の小さな金庫を1つ開ける。
          </p>
          <KeyTable rows={SAFE_KEYS} />
        </div>
        <div className="card">
          <span className="tag y">ROOM KEYS</span>
          <h2>部屋の鍵（13）</h2>
          <p className="muted" style={{ margin: "0 0 6px", fontSize: 12 }}>
            11本がエピック、2本がレジェンダリー（名前がオレンジ）。部屋の中にはたいていパソコンがある。
          </p>
          <KeyTable rows={ROOM_KEYS} showRarity />
        </div>
      </div>

      <div className="cols2">
        <div className="card">
          <span className="tag r">KEYCARDS</span>
          <h2>キーカード（4）</h2>
          <p className="muted" style={{ margin: "0 0 6px", fontSize: 12 }}>
            すべてレジェンダリー。奥の倉庫や金庫室に入れる。
          </p>
          <KeyTable rows={KEYCARDS} />
        </div>
        <div className="card">
          <span className="tag r">ID CARDS</span>
          <h2>IDカード（2）</h2>
          <p className="muted" style={{ margin: "0 0 6px", fontSize: 12 }}>
            エキゾチック。拾えないので Lenny's Motel の怪しいドアで交換する。
          </p>
          {ID_CARDS.map((c) => (
            <div key={c.name} style={{ borderTop: "1px dashed var(--line)", padding: "8px 0" }}>
              <b style={{ color: RARITY.exotic.color }}>{c.name}</b>
              <div style={{ fontSize: 13 }}>開ける所：{c.opens}</div>
              <div style={{ fontSize: 13 }}>
                交換に要る物：<span className="accent">{c.cost}</span>
              </div>
              <div className="muted" style={{ fontSize: 11 }}>
                {c.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
