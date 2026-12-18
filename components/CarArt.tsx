// 車両のシルエット（このサイトのオリジナル。車体の形だけを表し、実在の車やゲームの見た目を写したものではない）
import type { BodyType } from "@/lib/arsenal";

type Shape = { body: string; win: string; wheels: [number, number]; r: number; extra?: string };

const SHAPES: Record<Exclude<BodyType, "heli">, Shape> = {
  hatchback: {
    body: "M52,80 L52,46 Q52,38 60,36 L76,32 L118,32 Q126,32 132,38 L148,52 L178,56 Q186,58 186,68 L186,80 Z",
    win: "M61,41 L77,36 L95,36 L95,50 L61,50 Z M101,36 L116,36 Q122,36 127,40 L138,50 L101,50 Z",
    wheels: [78, 162],
    r: 13,
  },
  compact: {
    body: "M30,80 L30,66 Q32,58 44,56 L74,52 L98,36 Q104,32 112,32 L146,32 Q156,32 162,38 L180,52 L202,56 Q212,58 212,68 L212,80 Z",
    win: "M80,52 L101,38 Q105,35 112,35 L144,35 Q151,35 156,40 L170,52 Z",
    wheels: [66, 178],
    r: 13,
  },
  sedan: {
    body: "M14,80 L14,66 Q16,58 30,56 L70,52 L96,34 Q102,30 112,30 L152,30 Q162,30 170,36 L190,52 L218,56 Q228,58 228,68 L228,80 Z",
    win: "M76,52 L99,36 Q104,33 112,33 L150,33 Q158,33 164,38 L180,52 Z",
    wheels: [58, 186],
    r: 14,
  },
  police: {
    body: "M14,80 L14,66 Q16,58 30,56 L70,52 L96,34 Q102,30 112,30 L152,30 Q162,30 170,36 L190,52 L218,56 Q228,58 228,68 L228,80 Z",
    win: "M76,52 L99,36 Q104,33 112,33 L150,33 Q158,33 164,38 L180,52 Z",
    wheels: [58, 186],
    r: 14,
    extra: "lights",
  },
  van: {
    body: "M14,80 L14,30 Q14,22 24,22 L176,22 Q186,22 192,30 L206,52 L222,58 Q228,60 228,70 L228,80 Z",
    win: "M152,28 L176,28 Q182,28 186,34 L197,52 L152,52 Z",
    wheels: [54, 192],
    r: 14,
  },
  pickup: {
    body: "M12,82 L12,50 L104,50 L110,26 Q112,20 120,20 L160,20 Q168,20 172,26 L186,48 L218,52 Q228,54 228,64 L228,82 Z",
    win: "M114,46 L118,28 Q120,24 126,24 L158,24 Q164,24 167,28 L179,46 Z",
    wheels: [50, 190],
    r: 17,
  },
  suv: {
    body: "M14,74 L14,26 Q14,20 22,20 L150,20 Q160,20 166,26 L186,44 L218,48 Q228,50 228,62 L228,74 Z",
    win: "M24,26 L86,26 L86,42 L24,42 Z M94,26 L148,26 Q155,26 160,31 L172,42 L94,42 Z",
    wheels: [56, 186],
    r: 17,
  },
  muscle: {
    body: "M10,80 L10,62 Q12,56 24,54 L60,52 L86,36 Q90,34 98,34 L132,34 Q140,34 146,40 L160,52 L222,56 Q230,58 230,68 L230,80 Z",
    win: "M66,52 L88,39 Q92,37 98,37 L130,37 Q137,37 142,42 L152,52 Z",
    wheels: [54, 192],
    r: 15,
  },
  supercar: {
    body: "M12,78 L12,62 L30,54 L80,48 L112,38 Q118,36 126,36 L146,36 Q152,36 160,42 L198,58 L226,64 Q230,66 230,72 L230,78 Z",
    win: "M96,48 L116,40 Q120,39 126,39 L146,39 Q151,39 156,43 L178,54 Z",
    wheels: [60, 190],
    r: 14,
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

function Wheel({ x, r }: { x: number; r: number }) {
  const y = 92 - r;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="var(--bg)" stroke="var(--teal)" strokeWidth="2.5" />
      <circle cx={x} cy={y} r={r * 0.4} fill="none" stroke="var(--muted)" strokeWidth="2" />
    </g>
  );
}

export default function CarArt({ body, color = "var(--pink)" }: { body: BodyType; color?: string }) {
  return (
    <svg className="carart" viewBox="0 0 240 100" role="img" aria-label={LABEL[body] + "のイラスト"}>
      <line x1="4" y1="92.5" x2="236" y2="92.5" stroke="var(--line)" strokeWidth="2" strokeDasharray="10 6" />
      {body === "heli" ? (
        <g>
          <line x1="40" y1="14" x2="200" y2="14" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" />
          <line x1="120" y1="14" x2="120" y2="26" stroke="var(--muted)" strokeWidth="3" />
          <path d="M20,44 L96,50 L96,58 L20,52 Z" fill="var(--panel2)" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M14,34 L22,34 L26,52 L18,52 Z" fill="var(--panel2)" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M92,46 Q96,26 124,26 L150,26 Q186,26 192,50 Q194,70 164,72 L112,72 Q92,72 92,58 Z" fill="var(--panel2)" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M156,31 Q180,33 186,50 L156,50 Z" fill="rgba(63,242,215,0.18)" stroke="var(--teal)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M124,32 L148,32 L148,50 L124,50 Z" fill="rgba(63,242,215,0.18)" stroke="var(--teal)" strokeWidth="1.5" />
          <line x1="120" y1="72" x2="114" y2="86" stroke="var(--muted)" strokeWidth="2.5" />
          <line x1="168" y1="72" x2="174" y2="86" stroke="var(--muted)" strokeWidth="2.5" />
          <line x1="100" y1="87" x2="190" y2="87" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : (
        <CarBody s={SHAPES[body]} color={body === "police" ? "var(--cop)" : color} />
      )}
    </svg>
  );
}

function CarBody({ s, color }: { s: Shape; color: string }) {
  return (
    <g>
      <path d={s.body} fill="var(--panel2)" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
      <path d={s.win} fill="rgba(63,242,215,0.18)" stroke="var(--teal)" strokeWidth="1.5" strokeLinejoin="round" />
      {s.extra === "lights" && (
        <g>
          <rect x="114" y="23" width="16" height="7" rx="2" fill="var(--cop)" />
          <rect x="130" y="23" width="16" height="7" rx="2" fill="var(--danger)" />
        </g>
      )}
      <Wheel x={s.wheels[0]} r={s.r} />
      <Wheel x={s.wheels[1]} r={s.r} />
    </g>
  );
}
