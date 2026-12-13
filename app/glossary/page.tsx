"use client";

import { useState } from "react";
import { TERMS } from "@/lib/reference";

export default function GlossaryPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const cats = Array.from(new Set(TERMS.map((t) => t.cat)));
  const list = TERMS.filter(
    (t) => (cat === "all" || t.cat === cat) && (!q || (t.en + t.ja + t.desc).toLowerCase().includes(q.toLowerCase())),
  ).sort((a, b) => a.en.localeCompare(b.en));

  return (
    <>
      <h1>Street Slang</h1>
      <p className="sub">ゲーム画面の英語と、その意味。英語でも日本語でも探せる</p>

      <div className="card">
        <span className="tag y">{TERMS.length} WORDS</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="例：Fence、洗浄、悪名" />
        <div className="tabs" style={{ flexWrap: "wrap", marginTop: 8, marginBottom: 0 }}>
          <button className={cat === "all" ? "on" : ""} onClick={() => setCat("all")}>
            すべて
          </button>
          {cats.map((c) => (
            <button key={c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="cols2">
        {list.map((t) => (
          <div className="card term" key={t.en}>
            <span className="pill" style={{ float: "right" }}>
              {t.cat}
            </span>
            <h2>{t.en}</h2>
            <div className="accent" style={{ fontSize: 13, fontWeight: 700 }}>
              {t.ja}
            </div>
            <p style={{ margin: "6px 0 0" }}>{t.desc}</p>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="muted">見つかりませんでした。</p>}
    </>
  );
}
