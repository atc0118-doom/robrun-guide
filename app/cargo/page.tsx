"use client";

import { useState } from "react";
import { money } from "@/lib/data";
import { RARITY, SMUGGLER_BONUS } from "@/lib/items";
import { CARGO, CARGO_HOWTO } from "@/lib/loot";

export default function CargoPage() {
  const [lv, setLv] = useState(1);
  const [onlyOpen, setOnlyOpen] = useState(false);
  const rows = CARGO.filter((c) => !onlyOpen || c.bench);
  const at = (v: number) => Math.round(v * (1 + SMUGGLER_BONUS[lv - 1]));

  return (
    <>
      <h1>Cargo</h1>
      <p className="sub">大きな積み荷の値段。Smuggler の買取、警官の押収報酬、作業台で開くまでの時間</p>

      <div className="card">
        <span className="tag y">NOTORIETY</span>
        <h2>自分の悪名レベル</h2>
        <div className="tabs" style={{ marginBottom: 6 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} className={lv === n ? "on" : ""} onClick={() => setLv(n)} style={{ flex: 1 }}>
              Lv{n}
            </button>
          ))}
        </div>
        <div className="muted" style={{ fontSize: 12 }}>
          Smuggler の買取 +{Math.round(SMUGGLER_BONUS[lv - 1] * 100)}%。押収の報酬は Lv1 の数字のままです。
        </div>
      </div>

      <div className="card">
        <span className="tag">PRICE LIST</span>
        <div className="row" style={{ justifyContent: "space-between", marginBottom: 6 }}>
          <h2 style={{ margin: 0 }}>カーゴ {rows.length}種</h2>
          <label className="chip">
            <input type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} />
            開けられる物だけ
          </label>
        </div>
        <table>
          <thead>
            <tr>
              <th>名前</th>
              <th className="num">売値</th>
              <th className="num">押収</th>
              <th className="num" style={{ whiteSpace: "nowrap" }}>開封</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.name}>
                <td>
                  <b style={{ color: RARITY[c.rarity].color }}>{c.name}</b>
                  {c.note && (
                    <div className="muted" style={{ fontSize: 11 }}>
                      {c.note}
                    </div>
                  )}
                </td>
                <td className="num cash">{money(at(c.value))}</td>
                <td className="num muted">{money(c.cop)}</td>
                <td className="num" style={{ fontSize: 12, whiteSpace: "nowrap" }}>
                  {c.open ? (
                    <>
                      {c.open}
                      <div className="muted" style={{ fontSize: 10 }}>
                        {c.bench === "lab" ? "ラボ" : "作業台"}
                      </div>
                    </>
                  ) : (
                    <span className="muted">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>
          名前の色はレア度。同じ名前でもレア度で値段が違う物があります。開封の「—」は開けられず、そのまま売る物。
        </p>
      </div>

      <div className="cols3">
        {CARGO_HOWTO.map((b) => (
          <div className="card" key={b.h}>
            <span className="tag">{b.h === "手に入れる" ? "GET" : b.h === "運ぶ" ? "HAUL" : "SELL"}</span>
            <h2>{b.h}</h2>
            <ul className="todo">
              {b.list.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
