// 車両のイラスト（このサイトのオリジナル。車体の形だけを表し、実在の車やゲームの見た目を写したものではない）
import type { BodyType } from "@/lib/arsenal";

type Shape = {
  top: string; // 後ろの下端から屋根を通って前の下端まで（下端の高さは車輪の中心）
  win: string;
  wheels: [number, number];
  r: number;
  paint: string;
  belt: number; // 窓の下のライン
  front: [number, number]; // ヘッドライト
  rear: [number, number]; // テールライト
  doors: number[];
  extra?: "police";
};

const SHAPES: Record<Exclude<BodyType, "heli">, Shape> = {
  hatchback: {
    top: "M52,79 L52,46 Q52,38 60,36 L76,32 L118,32 Q126,32 132,38 L148,52 L178,56 Q186,58 186,68 L186,79",
    win: "M61,41 L77,36 L95,36 L95,50 L61,50 Z M101,36 L116,36 Q122,36 127,40 L138,50 L101,50 Z",
    wheels: [78, 162],
    r: 13,
    paint: "#ffb547",
    belt: 53,
    front: [181, 60],
    rear: [53, 55],
    doors: [98, 136],
  },
  compact: {
    top: "M30,79 L30,66 Q32,58 44,56 L74,52 L98,36 Q104,32 112,32 L146,32 Q156,32 162,38 L180,52 L202,56 Q212,58 212,68 L212,79",
    win: "M80,52 L101,38 Q105,35 112,35 L126,35 L126,52 Z M131,35 L144,35 Q151,35 156,40 L170,52 L131,52 Z",
    wheels: [66, 178],
    r: 13,
    paint: "#5ec8ff",
    belt: 55,
    front: [207, 61],
    rear: [32, 62],
    doors: [128, 168],
  },
  sedan: {
    top: "M14,78 L14,66 Q16,58 30,56 L70,52 L96,34 Q102,30 112,30 L152,30 Q162,30 170,36 L190,52 L218,56 Q228,58 228,68 L228,78",
    win: "M76,52 L99,36 Q104,33 112,33 L128,33 L128,52 Z M133,33 L150,33 Q158,33 164,38 L180,52 L133,52 Z",
    wheels: [58, 186],
    r: 14,
    paint: "#b98bff",
    belt: 55,
    front: [223, 61],
    rear: [16, 62],
    doors: [130, 182],
  },
  police: {
    top: "M14,78 L14,66 Q16,58 30,56 L70,52 L96,34 Q102,30 112,30 L152,30 Q162,30 170,36 L190,52 L218,56 Q228,58 228,68 L228,78",
    win: "M76,52 L99,36 Q104,33 112,33 L128,33 L128,52 Z M133,33 L150,33 Q158,33 164,38 L180,52 L133,52 Z",
    wheels: [58, 186],
    r: 14,
    paint: "#e9eef7",
    belt: 55,
    front: [223, 61],
    rear: [16, 62],
    doors: [130, 182],
    extra: "police",
  },
  van: {
    top: "M14,78 L14,30 Q14,22 24,22 L176,22 Q186,22 192,30 L206,52 L222,58 Q228,60 228,70 L228,78",
    win: "M24,30 L66,30 L66,46 L24,46 Z M74,30 L142,30 L142,46 L74,46 Z M152,28 L176,28 Q182,28 186,34 L197,52 L152,52 Z",
    wheels: [54, 192],
    r: 14,
    paint: "#e6dfd2",
    belt: 55,
    front: [223, 64],
    rear: [15, 44],
    doors: [148, 98],
  },
  pickup: {
    top: "M12,75 L12,50 L104,50 L110,26 Q112,20 120,20 L160,20 Q168,20 172,26 L186,48 L218,52 Q228,54 228,64 L228,75",
    win: "M114,46 L118,28 Q120,24 126,24 L140,24 L140,46 Z M145,24 L158,24 Q164,24 167,28 L179,46 L145,46 Z",
    wheels: [50, 190],
    r: 17,
    paint: "#ff6a3d",
    belt: 50,
    front: [223, 58],
    rear: [13, 55],
    doors: [142, 104],
  },
  suv: {
    top: "M14,75 L14,26 Q14,20 22,20 L150,20 Q160,20 166,26 L186,44 L218,48 Q228,50 228,62 L228,75",
    win: "M24,26 L86,26 L86,42 L24,42 Z M94,26 L124,26 L124,42 L94,42 Z M129,26 L148,26 Q155,26 160,31 L172,42 L129,42 Z",
    wheels: [56, 186],
    r: 17,
    paint: "#9fb4c8",
    belt: 46,
    front: [223, 54],
    rear: [15, 34],
    doors: [90, 126, 168],
  },
  muscle: {
    top: "M10,77 L10,62 Q12,56 24,54 L60,52 L86,36 Q90,34 98,34 L132,34 Q140,34 146,40 L160,52 L222,56 Q230,58 230,68 L230,77",
    win: "M66,52 L88,39 Q92,37 98,37 L130,37 Q137,37 142,42 L152,52 Z",
    wheels: [54, 192],
    r: 15,
    paint: "#ff3d5a",
    belt: 56,
    front: [225, 61],
    rear: [12, 60],
    doors: [154],
  },
  supercar: {
    top: "M12,78 L12,62 L30,54 L80,48 L112,38 Q118,36 126,36 L146,36 Q152,36 160,42 L198,58 L226,64 Q230,66 230,72 L230,78",
    win: "M96,48 L116,40 Q120,39 126,39 L146,39 Q151,39 156,43 L178,54 Z",
    wheels: [60, 190],
    r: 14,
    paint: "#b6ff3d",
    belt: 58,
    front: [225, 67],
    rear: [14, 63],
    doors: [176],
  },
};

const LABEL: Record<BodyType, string> = {
  hatchback: "ハッチバック",
  compact: "コンパクトセダン",
  sedan: "セダン",
  police: "パトカー",
  van: "フルサイズバン",
  pickup: "ピックアップトラック",
  suv: "クロスオーバーSUV",
  muscle: "マッスルカー",
  supercar: "スーパーカー",
  heli: "ヘリコプター",
};

export function bodyLabel(b: BodyType) {
  return LABEL[b];
}

// 車体の下側を、タイヤの部分だけ丸くくり抜いて閉じる
function bodyPath(s: Shape) {
  const cy = 92 - s.r;
  const R = s.r + 3.5;
  const [rw, fw] = s.wheels;
  return `${s.top} L${fw + R},${cy} A${R},${R} 0 0 0 ${fw - R},${cy} L${rw + R},${cy} A${R},${R} 0 0 0 ${rw - R},${cy} Z`;
}

function Wheel({ x, r }: { x: number; r: number }) {
  const y = 92 - r;
  const spokes = [0, 72, 144, 216, 288];
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#141114" />
      <circle cx={x} cy={y} r={r * 0.62} fill="#2a2830" stroke="#d8dbe3" strokeWidth="1.6" />
      {spokes.map((a) => {
        const rad = (a * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={x}
            y1={y}
            x2={x + Math.cos(rad) * r * 0.58}
            y2={y + Math.sin(rad) * r * 0.58}
            stroke="#c4c8d2"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={x} cy={y} r={r * 0.16} fill="#d8dbe3" />
    </g>
  );
}

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
        <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.55" stopColor="#000" stopOpacity="0.05" />
        <stop offset="1" stopColor="#000" stopOpacity="0.5" />
      </linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3b4a63" />
        <stop offset="1" stopColor="#141a26" />
      </linearGradient>
      <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.45" />
        <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
      </linearGradient>
      <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" />
      </filter>
    </defs>
  );
}

export default function CarArt({ body }: { body: BodyType; color?: string }) {
  const id = `car-${body}`;
  return (
    <svg className="carart" viewBox="0 0 240 100" role="img" aria-label={LABEL[body] + "のイラスト"}>
      <Defs id={id} />
      {body === "heli" ? <Heli id={id} /> : <Car id={id} s={SHAPES[body]} />}
    </svg>
  );
}

function Car({ id, s }: { id: string; s: Shape }) {
  const d = bodyPath(s);
  const x0 = Math.min(s.rear[0], s.wheels[0] - s.r) - 4;
  const x1 = Math.max(s.front[0], s.wheels[1] + s.r) + 4;
  const cy = 92 - s.r;
  const [fx, fy] = s.front;
  const [rx, ry] = s.rear;
  return (
    <g>
      {/* 地面の影とヘッドライトの光 */}
      <ellipse cx={(x0 + x1) / 2} cy="93" rx={(x1 - x0) / 2} ry="4" fill="#000" opacity="0.55" />
      <path d={`M${fx},${fy - 2} L240,${fy - 10} L240,${fy + 14} L${fx},${fy + 3} Z`} fill={`url(#${id}-beam)`} />

      {/* 車体 */}
      <path d={d} fill={s.paint} />
      {s.extra === "police" && (
        <g>
          <rect x={s.wheels[0] + s.r + 4} y={s.belt + 4} width={s.wheels[1] - s.wheels[0] - 2 * s.r - 8} height="9" fill="#2a56c9" />
          <text x={(s.wheels[0] + s.wheels[1]) / 2} y={s.belt + 11.5} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#fff" letterSpacing="1">
            POLICE
          </text>
        </g>
      )}
      <path d={d} fill={`url(#${id}-shade)`} />
      <path d={d} fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="1" strokeLinejoin="round" />

      {/* 窓・ライン・ドア */}
      <clipPath id={`${id}-body`}>
        <path d={d} />
      </clipPath>
      <clipPath id={`${id}-win`}>
        <path d={s.win} />
      </clipPath>
      <path d={s.win} fill={`url(#${id}-glass)`} stroke="#000" strokeOpacity="0.4" strokeWidth="1" strokeLinejoin="round" />
      <g clipPath={`url(#${id}-win)`}>
        <path d="M60,60 L100,10 L116,10 L76,60 Z M124,60 L164,10 L172,10 L132,60 Z" fill="#fff" opacity="0.13" />
      </g>
      <g clipPath={`url(#${id}-body)`}>
        <line x1={x0} y1={s.belt} x2={x1} y2={s.belt} stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
        {s.doors.map((x) => (
          <line key={x} x1={x} y1={s.belt - 1} x2={x} y2={cy - 4} stroke="#000" strokeOpacity="0.3" strokeWidth="1" />
        ))}
      </g>

      {/* ライト */}
      <rect x={fx - 6} y={fy - 2} width="7" height="4" rx="2" fill="#fff3c4" filter={`url(#${id}-glow)`} />
      <rect x={fx - 6} y={fy - 2} width="7" height="4" rx="2" fill="#fffbe8" />
      <rect x={rx - 1} y={ry - 2} width="5" height="5" rx="1.5" fill="#ff2a3d" filter={`url(#${id}-glow)`} />
      <rect x={rx - 1} y={ry - 2} width="5" height="5" rx="1.5" fill="#ff5a66" />

      {s.extra === "police" && (
        <g>
          <rect x="114" y="25" width="16" height="6" rx="2" fill="#3d7bff" filter={`url(#${id}-glow)`} />
          <rect x="130" y="25" width="16" height="6" rx="2" fill="#ff4040" filter={`url(#${id}-glow)`} />
          <rect x="114" y="25" width="16" height="6" rx="2" fill="#6d9bff" />
          <rect x="130" y="25" width="16" height="6" rx="2" fill="#ff6a6a" />
        </g>
      )}

      <Wheel x={s.wheels[0]} r={s.r} />
      <Wheel x={s.wheels[1]} r={s.r} />
    </g>
  );
}

function Heli({ id }: { id: string }) {
  const body = "M92,46 Q96,26 124,26 L150,26 Q186,26 192,50 Q194,70 164,72 L112,72 Q92,72 92,58 Z";
  const tail = "M18,44 L96,48 L96,58 L18,52 Z";
  const fin = "M10,30 L20,30 L26,52 L16,52 Z";
  return (
    <g>
      <ellipse cx="140" cy="93" rx="56" ry="4" fill="#000" opacity="0.55" />
      {/* ローター（回転のぼかし） */}
      <ellipse cx="128" cy="15" rx="96" ry="3.5" fill="#d8dbe3" opacity="0.22" />
      <line x1="44" y1="15" x2="212" y2="15" stroke="#d8dbe3" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <rect x="124" y="15" width="8" height="12" rx="2" fill="#3a3640" />
      <circle cx="16" cy="40" r="9" fill="#d8dbe3" opacity="0.15" />

      {[tail, fin, body].map((p) => (
        <g key={p}>
          <path d={p} fill="#ff3d8b" />
          <path d={p} fill={`url(#${id}-shade)`} />
          <path d={p} fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="1" strokeLinejoin="round" />
        </g>
      ))}
      <path d="M156,31 Q180,33 186,50 L156,50 Z M124,32 L148,32 L148,50 L124,50 Z" fill={`url(#${id}-glass)`} stroke="#000" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="96" y1="58" x2="190" y2="58" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
      <rect x="186" y="56" width="5" height="4" rx="2" fill="#fffbe8" filter={`url(#${id}-glow)`} />
      <line x1="120" y1="72" x2="114" y2="86" stroke="#9a96a0" strokeWidth="2.5" />
      <line x1="168" y1="72" x2="174" y2="86" stroke="#9a96a0" strokeWidth="2.5" />
      <line x1="100" y1="87" x2="190" y2="87" stroke="#c4c8d2" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}
