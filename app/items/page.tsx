"use client";

import { useState } from "react";
import { money } from "@/lib/data";
import { CATEGORIES, ITEMS, RARITY, Rarity } from "@/lib/items";

export default function ItemsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [rarity, setRarity] = useState<string>("all");
  const [sort, setSort] = useState<"high" | "low" | "name">("high");

  const list = ITEMS.filter(
    (i) =>
      (cat === "all" || i.cat === cat) &&
      (rarity === "all" || i.rarity === rarity) &&
      (!q || (i.name + i.cat + (i.note ?? "")).toLowerCase().includes(q.toLowerCase())),
  ).sort((a, b) => (sort === "high" ? b.sell - a.sell : sort === "low" ? a.sell - b.sell : a.name.localeCompare(b.name)));

  return (
    <>
      <h1>The Fence</h1>
      <p className="sub">アイテムの売値の目安。持ち帰るか捨てるか迷ったときに</p>

      <div className="card">
        <span className="tag y">SEARCH</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="アイテム名で検索（英語名）" />
        <div className="grid2" style={{ marginTop: 8 }}>
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="all">すべての種類</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select value={rarity} onChange={(e) => setRarity(e.target.value)}>
            <option value="all">すべてのレア度</option>
            {(Object.keys(RARITY) as Rarity[]).map((r) => (
              <option key={r} value={r}>
                {RARITY[r].label}
              </option>
            ))}
          </select>
        </div>
        <div className="tabs" style={{ marginTop: 8, marginBottom: 0 }}>
          <button className={sort === "high" ? "on" : ""} onClick={() => setSort("high")}>
            高い順
          </button>
          <button className={sort === "low" ? "on" : ""} onClick={() => setSort("low")}>
            安い順
          </button>
          <button className={sort === "name" ? "on" : ""} onClick={() => setSort("name")}>
            名前順
          </button>
        </div>
      </div>

      <div className="card">
        <span className="tag">{list.length} ITEMS</span>
        <table>
          <tbody>
            {list.map((i) => (
              <tr key={i.name}>
                <td>
                  <div style={{ fontWeight: 700 }}>{i.name}</div>
                  <div style={{ fontSize: 11 }}>
                    <span style={{ color: RARITY[i.rarity].color }}>● {RARITY[i.rarity].label}</span>
                    <span className="muted"> ・ {i.cat}</span>
                  </div>
                  {i.note && (
                    <div className="muted" style={{ fontSize: 11 }}>
                      {i.note}
                    </div>
                  )}
                </td>
                <td className="num cash" style={{ verticalAlign: "top" }}>
                  {money(i.sell)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <p className="muted">見つかりませんでした。</p>}
      </div>

      <p className="muted">
        売値はノトリアティLv1の目安です。悪名が高いほど高く売れます。全アイテムではなく、よく見るものと高額なものを中心に載せています。コレクション系の小物は、3つそろえて箱にするとバラ売りより大幅に高くなります。
      </p>
    </>
  );
}
