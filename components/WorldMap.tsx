"use client";

import { useState } from "react";
import { money } from "@/lib/data";
import { DISTRICTS, LEVELS, Level } from "@/lib/mapdata";
import { HandPinBar, HandPinEditor, HandPinLayer, useHandPins } from "@/components/HandPins";

const R = 33; // 六角形の半径

function hex(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i);
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

export default function WorldMap() {
  const [sel, setSel] = useState<string>("highlands");
  const d = DISTRICTS.find((x) => x.id === sel) ?? DISTRICTS[0];
  const lv = LEVELS[d.level];
  const hp = useHandPins("world");
  const myPin = hp.pins.find((p) => p.id === hp.selected);

  return (
    <>
      <HandPinBar adding={hp.adding} setAdding={hp.setAdding} count={hp.pins.length} />

      <div className={"mapwrap paper " + (hp.adding ? "adding" : "")} style={{ maxHeight: "none" }}>
        <svg viewBox="0 0 440 320" width="100%" style={{ display: "block" }} onClickCapture={hp.onSvgClickCapture}>
          <defs>
            {/* 紙のざらつき */}
            <filter id="w-grain" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
              <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0.18 0" />
            </filter>
            {/* 手で描いたようなゆがみ */}
            <filter id="w-rough">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" />
            </filter>
            <filter id="w-rough2">
              <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="11" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
            </filter>
            {/* 色鉛筆の斜線 */}
            <pattern id="w-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#2f6f8f" strokeWidth="1.2" strokeOpacity="0.55" />
            </pattern>
            <pattern id="w-hatch3" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
              <line x1="0" y1="0" x2="0" y2="5" stroke="#c2185b" strokeWidth="1" strokeOpacity="0.45" />
            </pattern>
          </defs>

          {/* 紙 */}
          <rect width="440" height="320" fill="#ecdfc2" />
          <rect width="440" height="320" filter="url(#w-grain)" />
          {/* コーヒーのしみ */}
          <g filter="url(#w-rough2)" opacity="0.5">
            <circle cx="70" cy="62" r="34" fill="none" stroke="#8a5a2b" strokeWidth="3" strokeOpacity="0.35" />
            <circle cx="70" cy="62" r="31" fill="#a8743f" fillOpacity="0.08" />
          </g>

          <g filter="url(#w-rough)">
            {/* 海岸線と海（色鉛筆） */}
            <path d="M372 0 C 362 60, 384 110, 370 160 S 360 260, 378 320 L440 320 L440 0 Z" fill="url(#w-hatch)" />
            <path d="M372 0 C 362 60, 384 110, 370 160 S 360 260, 378 320" fill="none" stroke="#2b2118" strokeWidth="1.8" />
            {/* 川 */}
            <path d="M8 40 C 20 120, 0 200, 18 300" fill="none" stroke="#2f6f8f" strokeWidth="2.2" strokeOpacity="0.7" />
            <path d="M40 314 C 140 300, 220 318, 330 304" fill="none" stroke="#2f6f8f" strokeWidth="2.2" strokeOpacity="0.7" />
            {/* 道（鉛筆の点線） */}
            <path d="M190 165 L260 165 L330 135 L392 210" fill="none" stroke="#5a4632" strokeWidth="1.6" strokeDasharray="5 4" />
            <path d="M295 245 L392 210" fill="none" stroke="#5a4632" strokeWidth="1.6" strokeDasharray="5 4" />

            {/* 地区 */}
            {DISTRICTS.map((x) => {
              const c = LEVELS[x.level].ink;
              return (
                <g key={x.id} onClick={() => setSel(x.id)} style={{ cursor: "pointer" }}>
                  <polygon points={hex(x.x, x.y, R)} fill={c} fillOpacity="0.16" stroke="#2b2118" strokeWidth="1.6" />
                  {x.level === 3 && <polygon points={hex(x.x, x.y, R - 3)} fill="url(#w-hatch3)" />}
                </g>
              );
            })}
          </g>

          {/* 文字（ゆがませずに読みやすく） */}
          {DISTRICTS.map((x) => (
            <g key={x.id + "t"} onClick={() => setSel(x.id)} style={{ cursor: "pointer" }}>
              <text x={x.x} y={x.y + 1} textAnchor="middle" className="handlabel" fill="#2b2118">
                {x.name}
              </text>
              <text x={x.x} y={x.y + 14} textAnchor="middle" className="handlevel" fill={LEVELS[x.level].ink}>
                {"I".repeat(x.level)}
              </text>
            </g>
          ))}

          {/* 選んだ地区を赤ペンで丸囲み */}
          <g filter="url(#w-rough2)" style={{ pointerEvents: "none" }}>
            <ellipse cx={d.x} cy={d.y + 2} rx={R + 7} ry={R + 2} fill="none" stroke="#d62828" strokeWidth="2.4" transform={`rotate(-8 ${d.x} ${d.y})`} />
            <ellipse cx={d.x + 1} cy={d.y + 3} rx={R + 5} ry={R + 4} fill="none" stroke="#d62828" strokeWidth="1.2" strokeOpacity="0.7" transform={`rotate(6 ${d.x} ${d.y})`} />
          </g>

          {/* Looty Bay：赤マーカーで目立たせる */}
          <g filter="url(#w-rough)">
            <rect x="382" y="194" width="30" height="30" rx="3" fill="#d62828" fillOpacity="0.15" stroke="#d62828" strokeWidth="2" />
          </g>
          <text x="397" y="216" textAnchor="middle" className="handlabel" fill="#d62828" style={{ fontSize: 18 }}>
            $
          </text>
          <text x="398" y="242" textAnchor="middle" className="handlabel" fill="#d62828">
            LOOTY BAY
          </text>
          <text x="404" y="256" textAnchor="middle" className="handnote" fill="#d62828">
            ← the city
          </text>

          {/* 方位 */}
          <g transform="translate(30 280)" filter="url(#w-rough)">
            <path d="M0 14 L0 -14 M-5 -8 L0 -14 L5 -8" fill="none" stroke="#2b2118" strokeWidth="1.6" />
          </g>
          <text x="30" y="262" textAnchor="middle" className="handlabel" fill="#2b2118">
            N
          </text>
          <HandPinLayer pins={hp.pins} selected={hp.selected} onSelect={hp.setSelected} />

          <text x="50" y="304" className="handnote" fill="#5a4632">
            hand-drawn by a hobo — not to scale
          </text>
        </svg>
      </div>

      <div className="row" style={{ marginBottom: 12 }}>
        {([3, 2, 1] as Level[]).map((l) => (
          <span key={l} className="pill" style={{ color: LEVELS[l].color, borderColor: LEVELS[l].color }}>
            {LEVELS[l].label}
          </span>
        ))}
        <span className="muted" style={{ fontSize: 12 }}>
          地区をタップすると詳細
        </span>
      </div>

      {myPin && <HandPinEditor pin={myPin} update={hp.update} remove={hp.remove} close={() => hp.setSelected(null)} />}

      <div className="card">
        <span className="tag" style={{ background: lv.color, color: "#1d1512" }}>
          {lv.label}
        </span>
        <h2 style={{ fontFamily: "var(--display)", fontWeight: 400, fontSize: 28, letterSpacing: "0.04em", marginBottom: 0 }}>
          {d.name}
        </h2>
        <div className="muted">
          {d.ja}・{d.where}
        </div>
        {d.note && <p style={{ margin: "8px 0 0" }}>{d.note}</p>}
        <table style={{ marginTop: 8 }}>
          <tbody>
            <tr>
              <td className="muted">土地区画</td>
              <td className="num cash">{money(lv.plot)}</td>
            </tr>
            <tr>
              <td className="muted">集落まるごと</td>
              <td className="num cash">{money(lv.settlement)}</td>
            </tr>
            <tr>
              <td className="muted">資金洗浄レート</td>
              <td className="num">{lv.launder}</td>
            </tr>
            <tr>
              <td className="muted">使えるアイテム</td>
              <td className="num">{lv.items}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <span className="tag">THE DESERT</span>
        <ul className="todo">
          <li>10地区（レベル I が6、II が3、III が1）。地区は六角形のマスの集まりで、1マスが1つの集落</li>
          <li>集落の区画を借りて拠点を建てるか、集落を丸ごと買って住人から土地税を取れる（1人最大5集落）</li>
          <li>ワールドマップの下に「Home・Sales Center・Hub・Looty Bay」の移動ボタン</li>
          <li>2026年11月4日から、レベル I の区画は現金ではなく書類（Documents）で借りる形に変更</li>
        </ul>
      </div>
    </>
  );
}
