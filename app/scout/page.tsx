"use client";

import { useState } from "react";
import { KEYS, newId, useStored } from "@/lib/useStored";
import { money } from "@/lib/data";

type Target = {
  id: string;
  name: string;
  area: string;
  parking: string;
  sell: string;
  escape: string;
  loot: number;
  minutes: number;
  risk: 1 | 2 | 3;
  note: string;
  updatedAt: number;
};

const BLANK: Omit<Target, "id" | "updatedAt"> = {
  name: "",
  area: "",
  parking: "",
  sell: "",
  escape: "",
  loot: 0,
  minutes: 5,
  risk: 1,
  note: "",
};

const RISK = { 1: "低", 2: "中", 3: "高" } as const;

export default function ScoutPage() {
  const [targets, setTargets] = useStored<Target[]>(KEYS.scout, []);
  const [form, setForm] = useState(BLANK);
  const [editId, setEditId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"rate" | "new">("rate");

  function set<K extends keyof typeof BLANK>(k: K, v: (typeof BLANK)[K]) {
    setForm({ ...form, [k]: v });
  }

  function submit() {
    if (!form.name.trim()) return;
    if (editId) {
      setTargets(targets.map((t) => (t.id === editId ? { ...t, ...form, updatedAt: Date.now() } : t)));
    } else {
      setTargets([{ ...form, id: newId(), updatedAt: Date.now() }, ...targets]);
    }
    setForm(BLANK);
    setEditId(null);
    setOpen(false);
  }

  function edit(t: Target) {
    const { id, updatedAt, ...rest } = t;
    setForm(rest);
    setEditId(id);
    setOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function remove(id: string) {
    if (confirm("このメモを削除しますか？")) setTargets(targets.filter((t) => t.id !== id));
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(targets, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "robrun-scout.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importJson(file: File) {
    file.text().then((txt) => {
      try {
        const data = JSON.parse(txt) as Target[];
        if (!Array.isArray(data)) throw new Error();
        const ids = new Set(targets.map((t) => t.id));
        setTargets([...targets, ...data.filter((t) => t && t.name && !ids.has(t.id))]);
      } catch {
        alert("読み込めないファイルです");
      }
    });
  }

  const rateOf = (t: Target) => (t.minutes > 0 ? (t.loot / t.minutes) * 60 : 0);
  const list = targets
    .filter((t) => !q || (t.name + t.area + t.note).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "rate" ? rateOf(b) - rateOf(a) : b.updatedAt - a.updatedAt));

  return (
    <>
      <h1>Casing the Joint</h1>
      <p className="sub">
        私服で下見したら、出口・売り場・逃げ道を残しておく。次に同じ店を狙うときの判断が速くなります。
      </p>

      {!open ? (
        <button onClick={() => setOpen(true)} style={{ marginBottom: 12 }}>
          ＋ 新しい下見メモ
        </button>
      ) : (
        <div className="card">
          <span className="tag y">NEW INTEL</span>
          <h2>{editId ? "メモを編集" : "新しい下見メモ"}</h2>
          <div className="grid2">
            <div>
              <label>店・標的の名前 *</label>
              <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="例：REEF HOTEL" />
            </div>
            <div>
              <label>場所・エリア</label>
              <input value={form.area} onChange={(e) => set("area", e.target.value)} placeholder="例：Looty Bay 南" />
            </div>
            <div>
              <label>車を停める場所・出口</label>
              <input value={form.parking} onChange={(e) => set("parking", e.target.value)} />
            </div>
            <div>
              <label>売り場</label>
              <input value={form.sell} onChange={(e) => set("sell", e.target.value)} placeholder="例：ビーチの換金所" />
            </div>
          </div>
          <div style={{ marginTop: 8 }}>
            <label>逃げ道</label>
            <input value={form.escape} onChange={(e) => set("escape", e.target.value)} placeholder="例：マップ左の橋から帰る" />
          </div>
          <div className="grid2" style={{ marginTop: 8 }}>
            <div>
              <label>稼ぎの目安（$）</label>
              <input type="number" inputMode="numeric" value={form.loot || ""} onChange={(e) => set("loot", Number(e.target.value))} />
            </div>
            <div>
              <label>かかる時間（分）</label>
              <input type="number" inputMode="numeric" value={form.minutes || ""} onChange={(e) => set("minutes", Number(e.target.value))} />
            </div>
          </div>
          <div style={{ marginTop: 8 }}>
            <label>危険度（HEAT）</label>
            <div className="tabs">
              {([1, 2, 3] as const).map((r) => (
                <button key={r} className={form.risk === r ? "on" : ""} onClick={() => set("risk", r)}>
                  {RISK[r]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label>メモ</label>
            <textarea value={form.note} onChange={(e) => set("note", e.target.value)} placeholder="店番の人数、漁る棚、待ち伏せが多い時間など" />
          </div>
          <div className="row" style={{ marginTop: 10 }}>
            <button onClick={submit}>{editId ? "保存" : "追加"}</button>
            <button
              className="ghost"
              onClick={() => {
                setOpen(false);
                setEditId(null);
                setForm(BLANK);
              }}
            >
              キャンセル
            </button>
          </div>
        </div>
      )}

      {targets.length > 0 && (
        <div className="row" style={{ marginBottom: 12, flexWrap: "nowrap" }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="検索" />
          <select value={sort} onChange={(e) => setSort(e.target.value as "rate" | "new")} style={{ width: 130 }}>
            <option value="rate">時給順</option>
            <option value="new">新しい順</option>
          </select>
        </div>
      )}

      <div className="cols2">
      {list.map((t) => (
        <div className="card target" key={t.id}>
          <span className={"tag " + (t.risk === 3 ? "r" : "")}>TARGET FILE</span>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <h2 style={{ margin: 0 }}>{t.name}</h2>
            <span className="heat">
              HEAT
              {[1, 2, 3].map((n) => (
                <i key={n} className={n <= t.risk ? "on" + t.risk : ""} />
              ))}
            </span>
          </div>
          {t.area && <div className="muted">{t.area}</div>}
          <table style={{ marginTop: 6 }}>
            <tbody>
              {t.parking && (
                <tr>
                  <td className="muted">停車・出口</td>
                  <td>{t.parking}</td>
                </tr>
              )}
              {t.sell && (
                <tr>
                  <td className="muted">売り場</td>
                  <td>{t.sell}</td>
                </tr>
              )}
              {t.escape && (
                <tr>
                  <td className="muted">逃げ道</td>
                  <td>{t.escape}</td>
                </tr>
              )}
              <tr>
                <td className="muted">稼ぎ</td>
                <td>
                  <span className="cash">{money(t.loot)}</span> / {t.minutes}分（時給 <span className="cash">{money(rateOf(t))}</span>）
                </td>
              </tr>
            </tbody>
          </table>
          {t.note && <p className="note">{t.note}</p>}
          <div className="row" style={{ marginTop: 8 }}>
            <button className="ghost small" onClick={() => edit(t)}>
              編集
            </button>
            <button className="ghost small" onClick={() => remove(t.id)}>
              削除
            </button>
          </div>
        </div>
      ))}
      </div>

      <div className="card">
        <span className="tag">STASH</span>
        <h2>バックアップ・共有</h2>
        <p className="muted" style={{ marginTop: 0 }}>
          メモはこの端末だけに保存されます。ファイルに書き出せば、別の端末や仲間に渡せます。
        </p>
        <div className="row">
          <button className="ghost small" onClick={exportJson} disabled={targets.length === 0}>
            書き出す
          </button>
          <label className="ghost small" style={{ display: "inline-block", margin: 0 }}>
            <span style={{ border: "1px solid var(--line)", borderRadius: 6, padding: "4px 10px", color: "var(--text)", cursor: "pointer" }}>
              読み込む
            </span>
            <input
              type="file"
              accept="application/json"
              style={{ display: "none" }}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) importJson(f);
                e.target.value = "";
              }}
            />
          </label>
        </div>
      </div>
    </>
  );
}
