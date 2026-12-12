"use client";

import { useEffect, useState } from "react";
import { KEYS, newId, useStored } from "@/lib/useStored";

type PinType = "shop" | "sell" | "bush" | "safe" | "base" | "danger" | "other";
type Pin = { id: string; x: number; y: number; type: PinType; label: string; note: string };

const TYPES: Record<PinType, { label: string; color: string; icon: string }> = {
  shop: { label: "狙う店", color: "#ff3d8b", icon: "$" },
  sell: { label: "売り場", color: "#7dff9a", icon: "¥" },
  bush: { label: "栽培株", color: "#3ff2d7", icon: "♣" },
  safe: { label: "金庫・鍵", color: "#ffb547", icon: "■" },
  base: { label: "拠点", color: "#c58bff", icon: "⌂" },
  danger: { label: "危険", color: "#ff4040", icon: "!" },
  other: { label: "その他", color: "#efe3c6", icon: "•" },
};

// 写真を縮めて JPEG にする（端末の保存容量に収めるため）
function shrink(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const max = 1600;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      const ctx = c.getContext("2d");
      if (!ctx) return reject(new Error("canvas"));
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL("image/jpeg", 0.75));
    };
    img.onerror = () => reject(new Error("load"));
    img.src = URL.createObjectURL(file);
  });
}

export default function PinMap() {
  const [pins, setPins] = useStored<Pin[]>(KEYS.map, []);
  const [image, setImage] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState<PinType | "all">("all");
  const [zoom, setZoom] = useState(1);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try {
      setImage(localStorage.getItem(KEYS.mapImage));
    } catch {
      // 読めない環境
    }
  }, []);

  async function onFile(file: File) {
    try {
      const data = await shrink(file);
      setImage(data);
      try {
        localStorage.setItem(KEYS.mapImage, data);
        setMsg("");
      } catch {
        setMsg("画像が大きすぎて端末に保存できませんでした。表示はできますが、開き直すと消えます。");
      }
    } catch {
      setMsg("画像を読み込めませんでした。");
    }
  }

  function onMapClick(e: React.MouseEvent<HTMLDivElement>) {
    if (!adding) {
      setSelected(null);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    const pin: Pin = { id: newId(), x, y, type: "shop", label: "", note: "" };
    setPins([...pins, pin]);
    setSelected(pin.id);
    setAdding(false);
  }

  function update(id: string, patch: Partial<Pin>) {
    setPins(pins.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  function exportPins() {
    const blob = new Blob([JSON.stringify(pins, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "robrun-map-pins.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importPins(file: File) {
    file.text().then((txt) => {
      try {
        const data = JSON.parse(txt) as Pin[];
        if (!Array.isArray(data)) throw new Error();
        const ids = new Set(pins.map((p) => p.id));
        setPins([...pins, ...data.filter((p) => p && typeof p.x === "number" && !ids.has(p.id))]);
      } catch {
        setMsg("読み込めないファイルです。");
      }
    });
  }

  const sel = pins.find((p) => p.id === selected) ?? null;
  const shown = pins.filter((p) => filter === "all" || p.type === filter);

  return (
    <>
      <p className="muted" style={{ marginTop: 0 }}>ゲーム内マップのスクショを読み込んで、自分だけのピンを打てます。</p>

      {!image ? (
        <div className="card">
          <span className="tag y">STEP 1</span>
          <h2>マップのスクショを選ぶ</h2>
          <p className="muted">
            ゲーム内でマップを開いてスクショを撮り、ここで読み込みます。画像はこの端末にだけ保存され、どこにも送られません。
          </p>
          <label className="filebtn">
            画像を選ぶ
            <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
          </label>
        </div>
      ) : (
        <>
          <div className="row" style={{ marginBottom: 10 }}>
            <button onClick={() => setAdding(!adding)} className={adding ? "" : "ghost"}>
              {adding ? "地図をタップしてピンを置く…" : "＋ ピンを置く"}
            </button>
            <button className="ghost small" onClick={() => setZoom(zoom === 1 ? 2 : zoom === 2 ? 3 : 1)}>
              拡大 ×{zoom}
            </button>
          </div>

          <div className="tabs" style={{ flexWrap: "wrap" }}>
            <button className={filter === "all" ? "on" : ""} onClick={() => setFilter("all")}>
              すべて
            </button>
            {(Object.keys(TYPES) as PinType[]).map((t) => (
              <button key={t} className={filter === t ? "on" : ""} onClick={() => setFilter(t)}>
                <span style={{ color: TYPES[t].color }}>{TYPES[t].icon}</span> {TYPES[t].label}
              </button>
            ))}
          </div>

          <div className="mapwrap">
            <div className={"mapinner " + (adding ? "adding" : "")} style={{ width: `${zoom * 100}%` }} onClick={onMapClick}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="自分で撮ったゲーム内マップ" draggable={false} />
              {shown.map((p) => (
                <button
                  key={p.id}
                  className={"pin " + (selected === p.id ? "sel" : "")}
                  style={{ left: `${p.x}%`, top: `${p.y}%`, background: TYPES[p.type].color }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(p.id);
                    setAdding(false);
                  }}
                  aria-label={p.label || TYPES[p.type].label}
                >
                  <span>{TYPES[p.type].icon}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {msg && <p className="danger">{msg}</p>}

      {sel && (
        <div className="card">
          <span className="tag y">PIN</span>
          <div className="grid2">
            <div>
              <label>名前</label>
              <input value={sel.label} onChange={(e) => update(sel.id, { label: e.target.value })} placeholder="例：REEF HOTEL" />
            </div>
            <div>
              <label>種類</label>
              <select value={sel.type} onChange={(e) => update(sel.id, { type: e.target.value as PinType })}>
                {(Object.keys(TYPES) as PinType[]).map((t) => (
                  <option key={t} value={t}>
                    {TYPES[t].label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div style={{ marginTop: 8 }}>
            <label>メモ</label>
            <textarea value={sel.note} onChange={(e) => update(sel.id, { note: e.target.value })} placeholder="出口、時間帯、店番の数など" />
          </div>
          <div className="row" style={{ marginTop: 8 }}>
            <button className="ghost small" onClick={() => setSelected(null)}>
              閉じる
            </button>
            <button
              className="ghost small"
              onClick={() => {
                setPins(pins.filter((p) => p.id !== sel.id));
                setSelected(null);
              }}
            >
              このピンを削除
            </button>
          </div>
        </div>
      )}

      {pins.length > 0 && (
        <div className="card">
          <span className="tag">{pins.length} PINS</span>
          <table>
            <tbody>
              {shown.map((p) => (
                <tr key={p.id} onClick={() => setSelected(p.id)} style={{ cursor: "pointer" }}>
                  <td style={{ width: 24, color: TYPES[p.type].color }}>{TYPES[p.type].icon}</td>
                  <td>
                    <b>{p.label || "（名前なし）"}</b>
                    <div className="muted" style={{ fontSize: 11 }}>
                      {TYPES[p.type].label}
                      {p.note ? " ・ " + p.note : ""}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {image && (
        <div className="card">
          <span className="tag">STASH</span>
          <h2>ピンの保存と共有</h2>
          <p className="muted" style={{ marginTop: 0 }}>
            ピンだけをファイルにして仲間に渡せます。相手も同じマップのスクショを読み込めば、同じ位置に出ます。
          </p>
          <div className="row">
            <button className="ghost small" onClick={exportPins} disabled={pins.length === 0}>
              ピンを書き出す
            </button>
            <label className="filebtn small">
              ピンを読み込む
              <input type="file" accept="application/json" onChange={(e) => e.target.files?.[0] && importPins(e.target.files[0])} />
            </label>
            <label className="filebtn small">
              地図を差し替え
              <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
            </label>
          </div>
        </div>
      )}
    </>
  );
}
