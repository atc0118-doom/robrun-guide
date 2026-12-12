"use client";

import { useState } from "react";
import { Building, CITY, CITY_TIPS, CityArea, KINDS, Kind } from "@/lib/mapdata";
import { HandPinBar, HandPinEditor, HandPinLayer, useHandPins } from "@/components/HandPins";

const GAP = 30;

// 地区の四角の中に建物アイコンを並べる（地区内の配置は目安）
function layout(a: CityArea) {
  const [x, y, w] = a.rect;
  const cols = Math.max(1, Math.floor((w - 12) / GAP));
  const list = a.buildings.filter((b) => b.kind !== "bank");
  const spots = list.map((b, i) => ({
    b,
    x: x + 18 + (i % cols) * GAP,
    y: y + 38 + Math.floor(i / cols) * GAP,
  }));
  const bank = a.buildings.find((b) => b.kind === "bank");
  // 銀行は街の北東寄り（ダウンタウンの右上）
  if (bank) spots.unshift({ b: bank, x: x + w - 16, y: y + 16 });
  return spots;
}

export default function CityMap() {
  const [sel, setSel] = useState("downtown");
  const [bsel, setBsel] = useState<string | null>("Looty Bay Bank");
  const [filter, setFilter] = useState<Kind | "all">("all");
  const hp = useHandPins("city");
  const area = CITY.find((a) => a.id === sel) ?? CITY[0];
  const building: Building | undefined = area.buildings.find((b) => b.name === bsel);
  const myPin = hp.pins.find((p) => p.id === hp.selected);
  const kindsInCity = Array.from(new Set(CITY.flatMap((a) => a.buildings.map((b) => b.kind))));

  return (
    <>
      <HandPinBar adding={hp.adding} setAdding={hp.setAdding} count={hp.pins.length} />

      <div className={"mapwrap paper " + (hp.adding ? "adding" : "")} style={{ maxHeight: "none" }}>
        <svg viewBox="0 0 400 300" width="100%" style={{ display: "block" }} onClickCapture={hp.onSvgClickCapture}>
          <defs>
            <filter id="c-grain" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" />
              <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0.18 0" />
            </filter>
            <filter id="c-rough">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="9" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" />
            </filter>
            <filter id="c-rough2">
              <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="13" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
            </filter>
            <pattern id="c-sea" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#2f6f8f" strokeWidth="1.2" strokeOpacity="0.55" />
            </pattern>
          </defs>

          <rect width="400" height="300" fill="#ecdfc2" />
          <rect width="400" height="300" filter="url(#c-grain)" />
          {Array.from({ length: 14 }, (_, i) => (
            <line key={i} x1="0" x2="400" y1={22 + i * 20} y2={22 + i * 20} stroke="#7fa7c9" strokeOpacity="0.25" strokeWidth="0.8" />
          ))}
          <line x1="34" x2="34" y1="0" y2="300" stroke="#d62828" strokeOpacity="0.3" strokeWidth="1" />

          <g filter="url(#c-rough)">
            <path d="M0 0 L28 0 C 22 80, 34 160, 24 300 L0 300 Z" fill="url(#c-sea)" />
            <path d="M28 0 C 22 80, 34 160, 24 300" fill="none" stroke="#2b2118" strokeWidth="1.6" />
            <rect x="10" y="150" width="30" height="6" fill="none" stroke="#5a4632" strokeWidth="1.4" />
            {CITY.map((a) => {
              const [x, y, w, h] = a.rect;
              return (
                <rect
                  key={a.id}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="4"
                  fill={a.ink}
                  fillOpacity="0.12"
                  stroke="#2b2118"
                  strokeWidth="1.6"
                  strokeDasharray={a.confirmed ? undefined : "6 5"}
                  onClick={() => {
                    setSel(a.id);
                    setBsel(null);
                  }}
                  style={{ cursor: "pointer" }}
                />
              );
            })}
          </g>

          {/* 地区名（四角の左上） */}
          {CITY.map((a) => {
            const [x, y] = a.rect;
            return (
              <text key={a.id + "t"} x={x + 6} y={y + 16} className="handlabel" fill="#2b2118" style={{ pointerEvents: "none" }}>
                {a.name}
                {a.confirmed ? "" : " ?"}
              </text>
            );
          })}

          {/* 選んだ地区に赤ペン */}
          {!bsel &&
            (() => {
              const [x, y, w, h] = area.rect;
              return (
                <g filter="url(#c-rough2)" style={{ pointerEvents: "none" }}>
                  <ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2 + 8} ry={h / 2 + 6} fill="none" stroke="#d62828" strokeWidth="2.4" transform={`rotate(-4 ${x + w / 2} ${y + h / 2})`} />
                </g>
              );
            })()}

          {/* 建物のピン */}
          {CITY.map((a) =>
            layout(a).map(({ b, x, y }) => {
              const k = KINDS[b.kind];
              const on = bsel === b.name && sel === a.id;
              const dim = filter !== "all" && filter !== b.kind;
              return (
                <g
                  key={a.id + b.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSel(a.id);
                    setBsel(b.name);
                  }}
                  style={{ cursor: "pointer", opacity: dim ? 0.18 : 1 }}
                >
                  <g filter="url(#c-rough)">
                    <circle cx={x} cy={y} r="10" fill="#f6ecd3" stroke={k.color} strokeWidth="1.8" />
                  </g>
                  <text x={x} y={y + 4} textAnchor="middle" className="handlabel" fill={k.color} style={{ fontSize: 11 }}>
                    {k.glyph}
                  </text>
                  {on && (
                    <g filter="url(#c-rough2)">
                      <circle cx={x} cy={y} r="15" fill="none" stroke="#d62828" strokeWidth="2.2" />
                    </g>
                  )}
                </g>
              );
            }),
          )}

          <HandPinLayer pins={hp.pins} selected={hp.selected} onSelect={hp.setSelected} />

          <text x="6" y="292" className="handnote" fill="#2f6f8f">
            sea
          </text>
          <text x="394" y="292" textAnchor="end" className="handnote" fill="#5a4632">
            not to scale
          </text>
        </svg>
      </div>

      <div className="tabs" style={{ flexWrap: "wrap" }}>
        <button className={filter === "all" ? "on" : ""} onClick={() => setFilter("all")}>
          すべて
        </button>
        {kindsInCity.map((k) => (
          <button key={k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>
            <span style={{ color: KINDS[k].color }}>{KINDS[k].glyph}</span> {KINDS[k].label}
          </button>
        ))}
      </div>

      {myPin && <HandPinEditor pin={myPin} update={hp.update} remove={hp.remove} close={() => hp.setSelected(null)} />}

      {building && (
        <div className="card">
          <span className="tag" style={{ background: KINDS[building.kind].color, color: "#fff" }}>
            {KINDS[building.kind].label}
          </span>
          <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 26, letterSpacing: "0.04em", marginBottom: 0 }}>
            {building.name}
          </h2>
          <div className="muted">
            {building.ja}・{area.name}
          </div>
          <p style={{ margin: "8px 0 0" }}>{building.note ?? "詳しい情報はまだ集まっていません。下見メモに残していきましょう。"}</p>
        </div>
      )}

      <div className="card">
        <span className="tag" style={{ background: area.color, color: "#1d1512" }}>
          DISTRICT
        </span>
        <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 26, letterSpacing: "0.04em", marginBottom: 0 }}>
          {area.name}
        </h2>
        <div className="muted">
          {area.ja}・{area.where}
        </div>
        <table style={{ marginTop: 8 }}>
          <tbody>
            {area.buildings.map((b) => (
              <tr key={b.name} onClick={() => setBsel(b.name)} style={{ cursor: "pointer" }}>
                <td style={{ width: 22, color: KINDS[b.kind].color, fontWeight: 900 }}>{KINDS[b.kind].glyph}</td>
                <td>
                  <b>{b.name}</b>
                  <span className="muted" style={{ fontSize: 12 }}>
                    {" "}
                    {b.ja}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <span className="tag y">STREET RULES</span>
        <ul className="todo">
          {CITY_TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
