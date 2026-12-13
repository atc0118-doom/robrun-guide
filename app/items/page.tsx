"use client";

import { Fragment, useState } from "react";
import { money } from "@/lib/data";
import { CATEGORIES, FENCE_BONUS, ITEMS, RARITY, Rarity, SMUGGLER_BONUS, buyerOf, perSlot, priceAt } from "@/lib/items";

export default function ItemsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [rarity, setRarity] = useState<string>("all");
  const [sort, setSort] = useState<"high" | "slot" | "low" | "name">("high");
  const [open, setOpen] = useState<string | null>(null);
  const [lv, setLv] = useState(1);

  const list = ITEMS.filter(
    (i) =>
      (cat === "all" || i.cat === cat) &&
      (rarity === "all" || i.rarity === rarity) &&
      (!q || (i.name + i.cat + (i.note ?? "")).toLowerCase().includes(q.toLowerCase())),
  ).sort((a, b) => (sort === "high" ? priceAt(b, lv) - priceAt(a, lv) : sort === "slot" ? (perSlot(b) ?? -1) - (perSlot(a) ?? -1) : sort === "low" ? priceAt(a, lv) - priceAt(b, lv) : a.name.localeCompare(b.name)));

  return (
    <>
      <h1>The Fence</h1>
      <p className="sub">アイテムの売値の目安。持ち帰るか捨てるか迷ったときに</p>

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
          Fence に売る物 +{Math.round(FENCE_BONUS[lv - 1] * 100)}%・Smuggler に売る物 +{Math.round(SMUGGLER_BONUS[lv - 1] * 100)}%。下の売値に反映されます。
        </div>
      </div>

      <div className="card">
        <span className="tag">SEARCH</span>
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
          <button className={sort === "slot" ? "on" : ""} onClick={() => setSort("slot")}>
            1マスの価値順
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
              <Fragment key={i.name}>
                <tr onClick={() => setOpen(open === i.name ? null : i.name)} style={{ cursor: "pointer" }}>
                  <td>
                    <div style={{ fontWeight: 700 }}>
                      {i.name}
                      {i.size && <span className="sizechip">{i.size[0]}×{i.size[1]}</span>}
                    </div>
                    <div style={{ fontSize: 11 }}>
                      <span style={{ color: RARITY[i.rarity].color }}>● {RARITY[i.rarity].label}</span>
                      <span className="muted"> ・ {i.cat}</span>
                    </div>
                  </td>
                  <td className="num cash" style={{ verticalAlign: "top" }}>
                    {money(priceAt(i, lv))}
                    <div className="muted" style={{ fontSize: 10, fontWeight: 400 }}>
                      {open === i.name ? "▲" : "▼"} {buyerOf(i) === "fence" ? "Fence" : buyerOf(i) === "smuggler" ? "Smuggler" : ""}
                    </div>
                  </td>
                </tr>
                {open === i.name && (
                  <tr className="itemdetail">
                    <td colSpan={2}>
                      {(i.desc || i.note) && (
                        <p style={{ margin: "0 0 6px" }}>
                          {i.desc}
                          {i.desc && i.note ? "。" : ""}
                          {i.note}
                        </p>
                      )}
                      <div className="detailgrid">
                        <div>
                          <span>大きさ</span>
                          <b>{i.size ? `${i.size[0]}×${i.size[1]}マス` : "—"}</b>
                        </div>
                        <div>
                          <span>重ねられる数</span>
                          <b>{i.stack ? `${i.stack}個` : i.size ? "1個" : "—"}</b>
                        </div>
                        <div>
                          <span>1マスあたり</span>
                          <b className="cash">{perSlot(i) !== null ? money(Math.round(priceAt(i, lv) / (i.size![0] * i.size![1]))) : "—"}</b>
                        </div>
                        <div>
                          <span>売る相手</span>
                          <b>{buyerOf(i) === "fence" ? "Fence" : buyerOf(i) === "smuggler" ? "Smuggler" : "—"}</b>
                        </div>
                      </div>
                      <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>
                        見つかる場所：{i.where ?? "まだ調べ中"}
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <p className="muted">見つかりませんでした。</p>}
      </div>

      <p className="muted">
        行をタップすると、説明・大きさ・1マスあたりの値段・見つかる場所が出ます。アクションカメラ・宝くじ・カジノのチップの使い方は「特殊アイテム」のページにあります。売値の目安です。全アイテムではなく、よく見るものと高額なものを中心に載せています。コレクション系の小物は、3つそろえて箱にするとバラ売りより大幅に高くなります。
      </p>
    </>
  );
}
