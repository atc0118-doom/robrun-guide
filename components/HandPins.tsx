"use client";

import { useState } from "react";
import { KEYS, newId, useStored } from "@/lib/useStored";

// 手書き地図の上に自分で置くピン（この端末に保存）

export type HandPin = { id: string; map: string; x: number; y: number; label: string; note: string; color: string };

export const PIN_COLORS = [
  { color: "#d62828", label: "赤（狙う）" },
  { color: "#2a8a6f", label: "緑（売り場）" },
  { color: "#2f5fbf", label: "青（警察・危険）" },
  { color: "#c27a12", label: "黄（その他）" },
];

export function useHandPins(map: string) {
  const [all, setAll] = useStored<HandPin[]>(KEYS.handpins, []);
  const [adding, setAdding] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const pins = all.filter((p) => p.map === map);

  // SVG 上でタップした位置にピンを置く
  function onSvgClickCapture(e: React.MouseEvent<SVGSVGElement>) {
    if (!adding) return;
    e.stopPropagation();
    e.preventDefault();
    const svg = e.currentTarget;
    const m = svg.getScreenCTM();
    if (!m) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(m.inverse());
    const pin: HandPin = { id: newId(), map, x: p.x, y: p.y, label: "", note: "", color: PIN_COLORS[0].color };
    setAll([...all, pin]);
    setSelected(pin.id);
    setAdding(false);
  }

  function update(id: string, patch: Partial<HandPin>) {
    setAll(all.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  function remove(id: string) {
    setAll(all.filter((p) => p.id !== id));
    setSelected(null);
  }

  return { pins, adding, setAdding, selected, setSelected, onSvgClickCapture, update, remove };
}

// SVG の中に描くピン（画鋲）
export function HandPinLayer({
  pins,
  selected,
  onSelect,
}: {
  pins: HandPin[];
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <>
      {pins.map((p) => (
        <g
          key={p.id}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(p.id);
          }}
          style={{ cursor: "pointer" }}
        >
          <ellipse cx={p.x + 2} cy={p.y + 3} rx="5" ry="2.5" fill="#000" fillOpacity="0.25" />
          <line x1={p.x} y1={p.y} x2={p.x - 2} y2={p.y - 8} stroke="#555" strokeWidth="1.2" />
          <circle cx={p.x - 2} cy={p.y - 10} r={selected === p.id ? 6.5 : 5.5} fill={p.color} stroke="#2b2118" strokeWidth="1" />
          <circle cx={p.x - 3.5} cy={p.y - 11.5} r="1.6" fill="#fff" fillOpacity="0.7" />
          {p.label && (
            <text x={p.x + 6} y={p.y - 8} className="handnote" fill="#2b2118" style={{ fontSize: 9 }}>
              {p.label}
            </text>
          )}
        </g>
      ))}
    </>
  );
}

// ピンを置くボタン
export function HandPinBar({ adding, setAdding, count }: { adding: boolean; setAdding: (v: boolean) => void; count: number }) {
  return (
    <div className="row" style={{ marginBottom: 10 }}>
      <button onClick={() => setAdding(!adding)} className={adding ? "" : "ghost"}>
        {adding ? "地図をタップしてピンを置く…" : "＋ 自分のピンを置く"}
      </button>
      {count > 0 && <span className="muted">自分のピン {count}個</span>}
    </div>
  );
}

// 選んだピンの編集
export function HandPinEditor({
  pin,
  update,
  remove,
  close,
}: {
  pin: HandPin;
  update: (id: string, patch: Partial<HandPin>) => void;
  remove: (id: string) => void;
  close: () => void;
}) {
  return (
    <div className="card">
      <span className="tag y">MY PIN</span>
      <div className="grid2">
        <div>
          <label>名前</label>
          <input value={pin.label} onChange={(e) => update(pin.id, { label: e.target.value })} placeholder="例：裏口" />
        </div>
        <div>
          <label>色</label>
          <select value={pin.color} onChange={(e) => update(pin.id, { color: e.target.value })}>
            {PIN_COLORS.map((c) => (
              <option key={c.color} value={c.color}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div style={{ marginTop: 8 }}>
        <label>メモ</label>
        <textarea value={pin.note} onChange={(e) => update(pin.id, { note: e.target.value })} placeholder="出口、時間帯、店番の数など" />
      </div>
      <div className="row" style={{ marginTop: 8 }}>
        <button className="ghost small" onClick={close}>
          閉じる
        </button>
        <button className="ghost small" onClick={() => remove(pin.id)}>
          このピンを削除
        </button>
      </div>
    </div>
  );
}
