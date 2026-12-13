"use client";

import { useState } from "react";
import { money } from "@/lib/data";
import { WEAPONS, WEAPON_NOTES, WEAPON_TYPES, WeaponType, dps } from "@/lib/arsenal";

type Sort = "dps" | "buy" | "research" | "name";

export default function WeaponsPage() {
  const [type, setType] = useState<WeaponType | "all">("all");
  const [mk, setMk] = useState<number | 0>(1);
  const [sort, setSort] = useState<Sort>("dps");

  const list = WEAPONS.filter((w) => (type === "all" || w.type === type) && (mk === 0 || w.mk === mk || w.lootOnly)).sort((a, b) =>
    sort === "dps"
      ? dps(b) - dps(a)
      : sort === "buy"
        ? (a.buy ?? 1e12) - (b.buy ?? 1e12)
        : sort === "research"
          ? (a.research ?? 1e12) - (b.research ?? 1e12)
          : a.name.localeCompare(b.name) || a.mk - b.mk,
  );

  return (
    <>
      <h1>The Armory</h1>
      <p className="sub">全武器のダメージ・連射・弾数・研究費・値段</p>

      <div className="card">
        <span className="tag y">FILTER</span>
        <div className="tabs" style={{ flexWrap: "wrap" }}>
          <button className={type === "all" ? "on" : ""} onClick={() => setType("all")}>
            すべて
          </button>
          {(Object.keys(WEAPON_TYPES) as WeaponType[]).map((t) => (
            <button key={t} className={type === t ? "on" : ""} onClick={() => setType(t)}>
              {WEAPON_TYPES[t]}
            </button>
          ))}
        </div>
        <div className="grid2">
          <select value={mk} onChange={(e) => setMk(Number(e.target.value))}>
            <option value={1}>Mk1 だけ</option>
            <option value={2}>Mk2 だけ</option>
            <option value={3}>Mk3 だけ</option>
            <option value={0}>すべての Mk</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="dps">火力（DPS）が高い順</option>
            <option value="buy">値段が安い順</option>
            <option value="research">研究費が安い順</option>
            <option value="name">名前順</option>
          </select>
        </div>
      </div>

      <div className="cols2">
        {list.map((w) => (
          <div className="card" key={w.name + w.mk}>
            <span className={"tag " + (w.lootOnly ? "r" : "")}>{w.lootOnly ? "LOOT ONLY" : WEAPON_TYPES[w.type]}</span>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 24, letterSpacing: "0.04em", margin: 0 }}>
                {w.name} <span className="accent">Mk{w.mk}</span>
              </h2>
              <span className="pill">{w.tier === null ? "—" : w.tier === 0 ? "どこでも" : `区域 ${"I".repeat(w.tier)}`}</span>
            </div>
            <div className="stats">
              <div>
                <b>{w.pellets ? `${w.dmg}×${w.pellets}` : w.dmg}</b>
                <span>ダメージ</span>
              </div>
              <div>
                <b>{w.rpm}</b>
                <span>連射/分</span>
              </div>
              <div>
                <b>{w.mag}</b>
                <span>弾数</span>
              </div>
              <div>
                <b className="accent">{dps(w)}</b>
                <span>DPS</span>
              </div>
            </div>
            <table>
              <tbody>
                <tr>
                  <td className="muted">研究費</td>
                  <td className="num">{w.research === null ? "—" : w.research === 0 ? "無料" : money(w.research)}</td>
                </tr>
                <tr>
                  <td className="muted">1丁の値段</td>
                  <td className="num cash">{w.buy === null ? "買えない" : money(w.buy)}</td>
                </tr>
                <tr>
                  <td className="muted">解放の条件</td>
                  <td className="num">
                    {w.req}
                    {w.jail ? `・刑期${w.jail}年` : ""}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <div className="card">
        <span className="tag y">GUN TALK</span>
        <ul className="todo">
          {WEAPON_NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>
          DPS は全弾命中・アーマーなしで計算した1秒あたりのダメージ。
        </p>
      </div>
    </>
  );
}
