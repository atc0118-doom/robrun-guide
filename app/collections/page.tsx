"use client";

import { useState } from "react";
import { money } from "@/lib/data";
import { ITEMS, SMUGGLER_BONUS } from "@/lib/items";
import { COLLECTIONS, COLLECTION_RULES, COLLECTION_TIERS, CollectionSet, CollectionTier, TABLE_COSTS } from "@/lib/loot";
import { KEYS, useStored } from "@/lib/useStored";

type Have = Record<string, boolean>;

const PRICE = new Map(ITEMS.map((i) => [i.name.toLowerCase(), i.sell]));

function progress(set: CollectionSet, have: Have) {
  const got = set.items.filter((i) => have[i.name]).length;
  return { got, total: set.items.length };
}

export default function CollectionsPage() {
  const [have, setHave] = useStored<Have>(KEYS.collect, {});
  const [tier, setTier] = useState<CollectionTier | "all">("all");
  const [lv, setLv] = useState(1);

  const toggle = (name: string) => setHave({ ...have, [name]: !have[name] });

  const list = COLLECTIONS.filter((c) => tier === "all" || c.tier === tier)
    .map((c) => ({ c, p: progress(c, have) }))
    .sort((a, b) => b.p.got / b.p.total - a.p.got / a.p.total);

  const ready = COLLECTIONS.filter((c) => {
    const p = progress(c, have);
    return p.got === p.total;
  });
  const near = COLLECTIONS.filter((c) => {
    const p = progress(c, have);
    return p.total - p.got === 1;
  });
  const owned = Object.values(have).filter(Boolean).length;

  function reset() {
    if (confirm("チェックをすべて外しますか？（新しいサーバー用）")) setHave({});
  }

  const crate = (t: CollectionTier) => Math.round(COLLECTION_TIERS[t].value * (1 + SMUGGLER_BONUS[lv - 1]));

  return (
    <>
      <h1>Collector</h1>
      <p className="sub">コレクションテーブルの全34セット。持っている物にチェックすると、そろいそうなセットが上に来ます</p>

      <div className="card">
        <span className="tag y">MY STASH</span>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <div className="muted">そろったセット</div>
            <div className="big cash">{ready.length}</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div className="muted">あと1つ</div>
            <div className="big">{near.length}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="muted">チェック済み</div>
            <div style={{ fontWeight: 700 }}>{owned} 個</div>
          </div>
        </div>
        {near.length > 0 && (
          <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>
            あと1つ：
            {near
              .map((c) => {
                const miss = c.items.find((i) => !have[i.name]);
                return `${c.theme}（${miss?.name}）`;
              })
              .join("、")}
          </p>
        )}
        <div className="tabs" style={{ marginTop: 10 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} className={lv === n ? "on" : ""} onClick={() => setLv(n)} style={{ flex: 1 }}>
              Lv{n}
            </button>
          ))}
        </div>
        <div className="muted" style={{ fontSize: 12 }}>
          悪名レベル。箱を Smuggler に売るときの値段（+{Math.round(SMUGGLER_BONUS[lv - 1] * 100)}%）に反映されます。
        </div>
      </div>

      <div className="tabs" style={{ marginBottom: 10, flexWrap: "wrap" }}>
        <button className={tier === "all" ? "on" : ""} onClick={() => setTier("all")}>
          すべて
        </button>
        {(Object.keys(COLLECTION_TIERS) as CollectionTier[]).map((t) => (
          <button key={t} className={tier === t ? "on" : ""} onClick={() => setTier(t)}>
            {COLLECTION_TIERS[t].label}
          </button>
        ))}
      </div>

      <div className="cols2">
        {list.map(({ c, p }) => {
          const t = COLLECTION_TIERS[c.tier];
          const done = p.got === p.total;
          return (
            <div className="card" key={c.id}>
              <span className={"tag " + (c.tier === "unique" ? "r" : c.tier === "special" ? "y" : "")}>{t.en}</span>
              {done && <span className="cleared">PACK IT</span>}
              <div className="row" style={{ justifyContent: "space-between", marginBottom: 2 }}>
                <h2 style={{ margin: 0 }}>{c.theme}</h2>
                <span className="cash" style={{ fontWeight: 700 }}>
                  {money(crate(c.tier))}
                </span>
              </div>
              <div className="muted" style={{ fontSize: 11, marginBottom: 4 }}>
                {t.crate}・{p.got}/{p.total}
              </div>
              <div className="bar" style={{ marginBottom: 4 }}>
                <div style={{ width: `${(p.got / p.total) * 100}%` }} />
              </div>
              {c.items.map((i) => {
                const price = PRICE.get(i.name.toLowerCase());
                return (
                  <label key={i.name} className={"check " + (have[i.name] ? "done" : "")}>
                    <input type="checkbox" checked={!!have[i.name]} onChange={() => toggle(i.name)} />
                    <span className="name">
                      {i.name}
                      {i.qty && <span className="accent"> ×{i.qty}</span>}
                    </span>
                    {price !== undefined && <span className="muted" style={{ fontSize: 11 }}>{money(price)}</span>}
                  </label>
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="cols2">
        <div className="card">
          <span className="tag">THE TABLE</span>
          <h2>テーブルと改造の費用</h2>
          <table>
            <thead>
              <tr>
                <th>名前</th>
                <th className="num">研究</th>
                <th className="num">購入</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_COSTS.map((r) => (
                <tr key={r.name}>
                  <td>
                    <b>{r.name}</b>
                    <div className="muted" style={{ fontSize: 11 }}>
                      {r.note}
                    </div>
                  </td>
                  <td className="num">{money(r.research)}</td>
                  <td className="num cash">{money(r.buy)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>
            全部そろえると合計 {money(TABLE_COSTS.reduce((a, r) => a + r.research + r.buy, 0))}。ユニークの箱1つ（$500,000）でほぼ元が取れます。
          </p>
        </div>
        <div className="card">
          <span className="tag y">HOUSE RULES</span>
          <h2>知っておくこと</h2>
          <ul className="todo">
            {COLLECTION_RULES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>
            ×10 の付いた物（Alcohol や Car Parts など）は、よく拾う安い品をまとめて10個。
          </p>
        </div>
      </div>

      <button className="ghost" onClick={reset}>
        新しいサーバー用にリセット
      </button>
    </>
  );
}
