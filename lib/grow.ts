// 栽培のデータ（2026年11月17日アップデート時点の数値、コミュニティ調べ）
// 変わったらここを書き換える。

export type Grade = "uncommon" | "epic" | "legendary";

export const GRADES: Record<Grade, { label: string; bag: number; mature: number; unripe: number }> = {
  uncommon: { label: "アンコモン", bag: 4000, mature: 30000, unripe: 20000 },
  epic: { label: "エピック", bag: 6000, mature: 45000, unripe: 30000 },
  legendary: { label: "レジェンダリー", bag: 8000, mature: 60000, unripe: 40000 },
};

export type Gear = { fan: boolean; pump: boolean; uv: boolean };

export const GEAR_INFO = [
  { key: "fan", name: "Fan", buy: 25000, research: 100000, note: "12%速くなる" },
  { key: "pump", name: "Water Pump", buy: 70000, research: 200000, note: "14%速くなる（区域Lv2）" },
  { key: "uv", name: "UV Lamp", buy: 250000, research: 500000, note: "24%速くなる（区域Lv3）" },
] as const;

// 1サイクルの秒数（装備の組み合わせごと）
const CYCLE: Record<string, number> = {
  "---": 3600,
  "f--": 3168,
  "-p-": 3096,
  "--u": 2736,
  "fp-": 2664,
  "f-u": 2304,
  "-pu": 2232,
  fpu: 1800,
};

export function cycleSeconds(g: Gear) {
  const key = (g.fan ? "f" : "-") + (g.pump ? "p" : "-") + (g.uv ? "u" : "-");
  return CYCLE[key];
}

export const BUSHES_PER_TABLE = 6;
export const TABLES_PER_ROOM = 6;
export const AVG_BAGS = 3; // 1株あたり2〜4袋

export function formatDuration(sec: number) {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}時間${m}分`;
  if (m > 0) return r ? `${m}分${r}秒` : `${m}分`;
  return `${r}秒`;
}
