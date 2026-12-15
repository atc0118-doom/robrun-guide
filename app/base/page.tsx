"use client";

import { useState } from "react";
import { money } from "@/lib/data";
import { BASE_NOTES, DECODERS, FUSES, HOUSES, HOUSE_STAT_HELP, LANDMARKS, OWNER_COSTS, OWNER_PERKS, OWNER_RISKS, OWNER_STEPS, PLOT_TITLES, SETTLEMENT_TITLES } from "@/lib/base";

export default function BasePage() {
  const [house, setHouse] = useState(0);
  const [fuses, setFuses] = useState<number[]>([0, 0, 0, 0]);
  const h = HOUSES[house];
  const fuseCount = fuses.reduce((a, b) => a + b, 0);
  const defense = h.defense + fuses.reduce((a, n, i) => a + n * FUSES[i].points, 0);
  const over = fuseCount > h.fuseSlots;

  return (
    <>
      <h1>Home Sweet Home</h1>
      <p className="sub">家ごとの効果、近くの特別な建物のボーナス、区画のレベル、集落のオーナーになる方法</p>

      <h2 className="section">HOUSES</h2>
      <div className="cols3">
        {HOUSES.map((x) => (
          <div className="card" key={x.name}>
            <span className={"tag " + (x.research === null ? "r" : x.tier === 1 ? "y" : "")}>
              区域 {"I".repeat(x.tier)}
              {x.research === null ? "・未実装" : ""}
            </span>
            <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 26, letterSpacing: "0.04em", marginBottom: 0 }}>{x.name}</h2>
            <div className="muted" style={{ fontSize: 12 }}>
              {x.ja}
            </div>
            <div className="stats" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div>
                <b>{x.defense}</b>
                <span>防御（素）</span>
              </div>
              <div>
                <b>{x.fuseSlots}</b>
                <span>ヒューズ枠</span>
              </div>
              <div>
                <b className="accent">{x.maxDefense}</b>
                <span>最大防御</span>
              </div>
              <div>
                <b>{x.boostSlots ?? "—"}</b>
                <span>洗浄スピードアップ枠</span>
              </div>
            </div>
            <table>
              <tbody>
                <tr>
                  <td className="muted">汚れたお金の上限</td>
                  <td className="num cash">{money(x.dirtyLimit)}</td>
                </tr>
                <tr>
                  <td className="muted">研究 / 購入</td>
                  <td className="num">
                    {x.research === null ? "—" : x.research === 0 ? "不要" : money(x.research)} / <span className="cash">{money(x.buy)}</span>
                  </td>
                </tr>
              </tbody>
            </table>
            {x.note && (
              <p className="muted" style={{ margin: "6px 0 0", fontSize: 12 }}>
                {x.note}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="card">
        <span className="tag">WHAT IT MEANS</span>
        <table>
          <tbody>
            {HOUSE_STAT_HELP.map((s) => (
              <tr key={s.label}>
                <td style={{ whiteSpace: "nowrap" }}>
                  <b>{s.label}</b>
                </td>
                <td className="muted" style={{ fontSize: 12 }}>
                  {s.text}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="section">NEIGHBORHOOD BONUSES</h2>
      <p className="muted" style={{ marginTop: -4 }}>
        ワールドマップの特別な建物に隣り合った集落に住むと、そこに住む全員がボーナスをもらえる。
      </p>
      <div className="cols2">
        {LANDMARKS.map((l) => (
          <div className="card" key={l.name}>
            <span className="tag">{l.ja}</span>
            <div className="row" style={{ flexWrap: "nowrap", alignItems: "flex-start" }}>
              <span className="landicon">{l.icon}</span>
              <div>
                <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 22, letterSpacing: "0.04em", margin: 0 }}>{l.name}</h2>
                <div style={{ fontWeight: 700 }}>{l.effect}</div>
                {l.tip && (
                  <div className="muted" style={{ fontSize: 12 }}>
                    {l.tip}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section">PLOT TITLES</h2>
      <div className="card">
        <span className="tag y">区画のレベル</span>
        <table>
          <thead>
            <tr>
              <th>区画</th>
              <th>解放されるもの</th>
              <th className="num">売却ボーナス</th>
            </tr>
          </thead>
          <tbody>
            {PLOT_TITLES.map((p) => (
              <tr key={p.lv}>
                <td>
                  <b>{p.lv}</b>
                  <div className="muted" style={{ fontSize: 11 }}>
                    研究{money(p.research)}
                    <br />
                    購入{money(p.buy)}
                  </div>
                </td>
                <td style={{ fontSize: 12 }}>{p.unlocks}</td>
                <td className="num cash">{p.sales}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>
          売却ボーナスは、住んでいる地区の Sales Center で売るときに上乗せされる。
        </p>
      </div>

      <h2 className="section">LANDLORD</h2>
      <div className="card">
        <span className="tag y">集落のオーナーになる</span>
        <p style={{ margin: "0 0 8px" }}>
          区画を借りて住むのではなく、集落（六角形のマス）をまるごと買うと「オーナー」になれる。住人から税が入る、待っているだけの収入源。
        </p>
        <ol className="steps">
          {OWNER_STEPS.map((st) => (
            <li key={st.title}>
              <b>{st.title}</b>
              <div className="muted" style={{ fontSize: 13 }}>
                {st.text}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="card">
        <span className="tag">SETTLEMENT TITLE</span>
        <h2>集落の権利書の値段</h2>
        <table>
          <thead>
            <tr>
              <th>権利書</th>
              <th className="num">研究</th>
              <th className="num">購入</th>
            </tr>
          </thead>
          <tbody>
            {SETTLEMENT_TITLES.map((t) => (
              <tr key={t.lv}>
                <td>
                  <b>{t.lv}</b> <span className="muted">（区域{t.tier}）</span>
                  <div className="muted" style={{ fontSize: 11 }}>
                    前提：{t.needs}
                  </div>
                </td>
                <td className="num">{money(t.research)}</td>
                <td className="num cash">{money(t.buy)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>
          何もない状態から Lv3 の集落を持つには、研究 $2,600,000 ＋ 権利書 $6,000,000 が必要。
        </p>
      </div>

      <div className="cols3">
        <div className="card">
          <span className="tag y">PERKS</span>
          <h2>オーナーの得</h2>
          <ul className="todo">
            {OWNER_PERKS.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <span className="tag">COSTS</span>
          <h2>オーナーが払うもの</h2>
          <ul className="todo">
            {OWNER_COSTS.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <span className="tag r">RISKS</span>
          <h2>気をつけること</h2>
          <ul className="todo">
            {OWNER_RISKS.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="section">DEFENSE CALCULATOR</h2>
      <div className="card">
        <span className="tag r">防御の計算</span>
        <div className="tabs">
          {HOUSES.map((x, i) => (
            <button key={x.name} className={house === i ? "on" : ""} onClick={() => setHouse(i)}>
              {x.name}
            </button>
          ))}
        </div>
        {FUSES.map((f, i) => (
          <div className="row" key={f.rarity} style={{ justifyContent: "space-between", flexWrap: "nowrap", margin: "4px 0" }}>
            <span style={{ fontSize: 13 }}>
              {f.rarity} <span className="muted">+{f.points}</span>
            </span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={fuses[i] || ""}
              placeholder="0"
              onChange={(e) => setFuses(fuses.map((v, j) => (j === i ? Math.max(0, Number(e.target.value)) : v)))}
              style={{ width: 80 }}
            />
          </div>
        ))}
        <div style={{ marginTop: 10 }}>
          <div className="muted">
            ヒューズ {fuseCount} / {h.fuseSlots} 枠{over && <span className="danger">（枠が足りません）</span>}
          </div>
          <div className="big">防御 {defense}</div>
          <table style={{ marginTop: 6 }}>
            <tbody>
              {DECODERS.map((d) => (
                <tr key={d.rarity}>
                  <td className="muted">破るのに必要なデコーダー（{d.rarity}）</td>
                  <td className="num">{Math.ceil(defense / d.points)}個</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <span className="tag y">HOUSE RULES</span>
        <ul className="todo">
          {BASE_NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
