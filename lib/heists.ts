// 強盗先28か所と大仕事4つのデータ（コミュニティ調べ）。アップデートで変わったらここを直す。
// low〜high は「必ず置いてある現金と品物」を全部取ったときの合計（悪名Lv1の売値）。
// find は運がよければ出る、その建物でいちばん高い品物。

export type ToolId = "safe" | "room" | "mini" | "card" | "drill" | "idcard" | "glass" | "jammer";

export const TOOLS: Record<ToolId, { ja: string; how: string }> = {
  safe: { ja: "金庫の鍵", how: "棚や引き出しからランダムに出る。建物ごとに別の鍵" },
  room: { ja: "部屋の鍵", how: "棚や金庫からランダムに出る。建物ごとに別の鍵" },
  mini: { ja: "Mini Drill", how: "研究 $100,000・1台 $18,000（区域レベル II）。金庫1つに1台使う" },
  card: { ja: "キーカード", how: "レジェンダリーの拾い物。建物ごとに別のカード" },
  drill: { ja: "Drill", how: "Lenny's Motel の怪しいドアで交換：満タンのアクションカメラ（エピック）1＋満タンのUSBハッキングツール2＋$50,000" },
  idcard: { ja: "IDカード", how: "Lenny's Motel の怪しいドアで交換。銀行用は満タンの Deposit Box Keys、警察署用は証拠品20個" },
  glass: { ja: "Glass Cutter", how: "Lenny's Motel の怪しいドアで、満タンの Code Tablet 3枚と交換" },
  jammer: { ja: "Jammer", how: "確かな入手方法はまだ見つかっていない" },
};

export const MINI_PRICE = 18000;
// 銀行で毎回かかる現金。Drill の交換に $50,000、IDカード用の Deposit Box Keys が $100,000。交換に出すカメラなどの価値は含まない
export const BANK_CASH = { drill: 50000, idcard: 100000 };
// 銀行の金塊。low / high に63本ぶんが入っている
export const GOLD = { bars: 63, price: 52000, stack: 5, cells: 2 };

export type HeistArea = "Downtown" | "Sunny Beach" | "Palmside" | "Loraine Hills";
export const HEIST_AREAS: HeistArea[] = ["Sunny Beach", "Downtown", "Palmside", "Loraine Hills"];

export type Heist = {
  id: string;
  name: string;
  ja: string;
  area: HeistArea;
  low: number;
  high: number;
  find?: { name?: string; value: number };
  sec: number; // 鍵や金庫を全部開けるのにかかる時間の合計（移動と回収は別）
  cams: number; // 少なくともこの台数
  spots: number;
  tools: ToolId[];
  safes?: number; // Mini Drill で開ける金庫の数（1つに1台使う）
  tip?: string;
};

export const HEISTS: Heist[] = [
  { id: "bank", name: "Looty Bay Bank", ja: "ルーティベイ銀行", area: "Downtown", low: 3626000, high: 3996000, find: { name: "Gold Bar", value: 52000 }, sec: 378, cams: 0, spots: 28, tools: ["drill", "idcard", "mini"], safes: 3, tip: "金額のほとんどは奥の金塊。IDカードがないと入れない" },
  { id: "police", name: "Police Station", ja: "警察署", area: "Palmside", low: 504942, high: 595392, find: { value: 12800 }, sec: 182, cams: 1, spots: 44, tools: ["idcard", "card", "mini"], safes: 3, tip: "金額のほとんどは地下の武器庫。警官プレイヤーの出勤場所でもある" },
  { id: "grand", name: "Grand Hotel", ja: "グランドホテル", area: "Sunny Beach", low: 63556, high: 118556, find: { name: "PRIDE Ring", value: 34876 }, sec: 123, cams: 2, spots: 50, tools: ["card", "mini", "jammer"], safes: 2, tip: "宝飾品の掘り出し物が多い。カメラは5台という報告もある" },
  { id: "strip", name: "Strip Club", ja: "ストリップクラブ", area: "Sunny Beach", low: 62690, high: 105840, find: { name: "Golden Jaguar Bottle", value: 27700 }, sec: 131, cams: 0, spots: 44, tools: ["room", "safe", "mini"], safes: 2, tip: "警報の操作盤が1つある。VIP ルームはレジェンダリーの部屋鍵" },
  { id: "cot3", name: "Cottage No. 3", ja: "コテージ3号", area: "Loraine Hills", low: 59204, high: 99504, sec: 134, cams: 1, spots: 30, tools: ["mini"], safes: 2, tip: "必要なのは Mini Drill だけ。そのわりに確定額が大きい" },
  { id: "gas", name: "Gas Station", ja: "ガソリンスタンド", area: "Downtown", low: 16150, high: 21100, find: { name: "Premium Car Compressor", value: 29760 }, sec: 195, cams: 0, spots: 35, tools: ["room", "safe", "mini"], safes: 3, tip: "隠し部屋が2つ。左はエピック、右はレジェンダリーの鍵" },
  { id: "art", name: "Art Gallery", ja: "美術館", area: "Palmside", low: 10650, high: 15900, find: { name: "Stone Maiden Statue", value: 27420 }, sec: 120, cams: 3, spots: 101, tools: ["card", "mini", "glass"], safes: 2, tip: "漁れる場所が101か所で街いちばん。展示の BIG EGG #53（$550,000）は確定額に入っていない" },
  { id: "jewe", name: "Jewelry Store East", ja: "宝石店（東）", area: "Downtown", low: 4500, high: 10800, find: { name: "AMINA Earrings", value: 33840 }, sec: 6, cams: 2, spots: 28, tools: [], tip: "手ぶらで行ける店では最高額。カメラは4台という報告もある" },
  { id: "jeww", name: "Jewelry Store West", ja: "宝石店（西）", area: "Sunny Beach", low: 4500, high: 10800, find: { name: "AMINA Earrings", value: 33840 }, sec: 6, cams: 2, spots: 28, tools: [], tip: "東の店と同じ作り。東が混んでいたらこちらへ" },
  { id: "cot5", name: "Cottage No. 5", ja: "コテージ5号", area: "Loraine Hills", low: 8704, high: 9304, sec: 74, cams: 0, spots: 24, tools: ["mini"], safes: 1 },
  { id: "ocean", name: "Ocean Breeze Café", ja: "オーシャンブリーズ・カフェ", area: "Sunny Beach", low: 2550, high: 8700, find: { name: "Golden Jaguar Bottle", value: 27700 }, sec: 4, cams: 0, spots: 19, tools: ["safe"], tip: "カメラなし。最初の練習に向く" },
  { id: "rusty", name: "Rusty Burgers Café", ja: "ラスティバーガー", area: "Downtown", low: 2250, high: 8100, find: { name: "Golden Jaguar Bottle", value: 27700 }, sec: 7, cams: 0, spots: 17, tools: ["safe"], tip: "カメラなし。最初の練習に向く" },
  { id: "phs", name: "Pharmacy (Sunny Beach)", ja: "薬局（サニービーチ）", area: "Sunny Beach", low: 2100, high: 6000, find: { name: "Cosmetic Ampule", value: 25216 }, sec: 72, cams: 1, spots: 23, tools: ["room", "safe", "mini"], safes: 1 },
  { id: "eqe", name: "Equipment Store East", ja: "装備店（東）", area: "Downtown", low: 1950, high: 5700, find: { name: "Collectible Multitool", value: 30400 }, sec: 128, cams: 0, spots: 17, tools: ["room", "mini"], safes: 2 },
  { id: "eqw", name: "Equipment Store West", ja: "装備店（西）", area: "Sunny Beach", low: 1950, high: 5700, find: { name: "Collectible Multitool", value: 30400 }, sec: 128, cams: 0, spots: 17, tools: ["room", "mini"], safes: 2 },
  { id: "cvs", name: "Convenience Store (Sunny Beach)", ja: "コンビニ（サニービーチ）", area: "Sunny Beach", low: 1800, high: 5400, find: { name: "Golden Jaguar Bottle", value: 27700 }, sec: 70, cams: 1, spots: 19, tools: ["room", "safe", "mini"], safes: 1 },
  { id: "cvc", name: "Convenience Store (Downtown Center)", ja: "コンビニ（中央）", area: "Downtown", low: 1650, high: 5100, find: { name: "Golden Jaguar Bottle", value: 27700 }, sec: 7, cams: 0, spots: 14, tools: ["safe"] },
  { id: "gune", name: "Gun Shop East", ja: "銃砲店（東）", area: "Downtown", low: 1650, high: 5100, find: { value: 24890 }, sec: 129, cams: 0, spots: 26, tools: ["room", "mini"], safes: 2 },
  { id: "gunw", name: "Gun Shop West", ja: "銃砲店（西）", area: "Sunny Beach", low: 1650, high: 5100, find: { value: 24890 }, sec: 129, cams: 0, spots: 26, tools: ["room", "mini"], safes: 2 },
  { id: "eld", name: "Electronics Store (Downtown)", ja: "家電店（ダウンタウン）", area: "Downtown", low: 1500, high: 4800, find: { value: 29556 }, sec: 6, cams: 1, spots: 15, tools: [] },
  { id: "els", name: "Electronics Store (Sunny Beach)", ja: "家電店（サニービーチ）", area: "Sunny Beach", low: 1500, high: 4800, find: { value: 29556 }, sec: 4, cams: 0, spots: 21, tools: ["safe"] },
  { id: "reef", name: "Reef Hotel", ja: "リーフホテル", area: "Sunny Beach", low: 1050, high: 3900, find: { name: "Platinum Disc", value: 36936 }, sec: 132, cams: 2, spots: 22, tools: ["room", "safe", "mini"], safes: 2, tip: "確定額は小さいが、掘り出し物は大仕事を除いて最高額" },
  { id: "seasons", name: "Seasons Hotel", ja: "シーズンズホテル", area: "Sunny Beach", low: 950, high: 3700, find: { name: "Platinum Disc", value: 36936 }, sec: 7, cams: 1, spots: 14, tools: ["safe"], tip: "Reef Hotel と同じ掘り出し物を、ずっと短い時間で狙える" },
  { id: "phd", name: "Pharmacy (Downtown)", ja: "薬局（ダウンタウン）", area: "Downtown", low: 1500, high: 3600, find: { name: "Cosmetic Ampule", value: 25216 }, sec: 72, cams: 1, spots: 23, tools: ["room", "safe", "mini"], safes: 1 },
  { id: "cvn", name: "Convenience Store (Downtown North)", ja: "コンビニ（北）", area: "Downtown", low: 1200, high: 3000, find: { name: "Golden Jaguar Bottle", value: 27700 }, sec: 70, cams: 1, spots: 19, tools: ["room", "safe", "mini"], safes: 1 },
  { id: "noble", name: "Noble's Mansion", ja: "貴族の邸宅", area: "Loraine Hills", low: 530, high: 980, sec: 8, cams: 1, spots: 22, tools: [], tip: "カメラは4台という報告もある" },
  { id: "elite", name: "Elite Cottage", ja: "高級コテージ", area: "Loraine Hills", low: 460, high: 760, sec: 8, cams: 0, spots: 21, tools: [] },
  { id: "cot4", name: "Cottage No. 4", ja: "コテージ4号", area: "Loraine Hills", low: 300, high: 600, sec: 10, cams: 0, spots: 19, tools: [], tip: "警報の操作盤が1つある" },
];

export type BigJob = { name: string; ja: string; prize: string; prizeNote: string; steps: string[]; warn: string };

export const BIG_JOBS: BigJob[] = [
  {
    name: "Gallery Exhibit",
    ja: "美術館の卵",
    prize: "$550,000",
    prizeNote: "BIG EGG #53（悪名Lv1の売値）",
    steps: [
      "Code Tablet を3枚、金庫を開けて満タンにする",
      "Lenny's Motel の怪しいドアで Glass Cutter 1個と交換",
      "美術館の展示ケースを切る。約30秒。カッターは使い切り",
      "卵は2×2マス。バッグを空けて行く",
    ],
    warn: "切り始めた瞬間に街じゅうへ通知が出る。満タンの Code Tablet 3枚はそのまま売っても約$225,000なので、差し引きの得は約$325,000",
  },
  {
    name: "Gold Vault",
    ja: "銀行の金塊",
    prize: "約$3,300,000",
    prizeNote: "金の延べ棒 最大63本 × $52,000",
    steps: [
      "Drill を物々交換で用意し、金庫室の大扉に設置。約60秒守る",
      "Deposit Box Keys（研究 $100,000・購入 $100,000・区域レベル III）を貸金庫で60ポイントまでためる",
      "Lenny's Motel で銀行用の IDカードと交換し、奥の金塊の金庫へ",
      "延べ棒は2×1マスに5本まで。63本で26マス必要なので、人数か往復で運ぶ",
    ],
    warn: "本数は報告によって8本から64本まで差があり、開発元は発表していない。金庫が開くと街じゅうに通知が出る",
  },
  {
    name: "Police Armory",
    ja: "警察署の武器庫",
    prize: "約$500,000〜",
    prizeNote: "武器庫を含む建物全体の確定額",
    steps: ["証拠品（Evidence）を20個集める。1マスに10個まで重なる", "Lenny's Motel で警察署用の IDカードと交換", "地下の武器庫を開ける。中は武器が中心"],
    warn: "警官プレイヤーが湧く建物。開けると街じゅうに通知が出る",
  },
  {
    name: "Exhibition Car",
    ja: "ホテルの展示車",
    prize: "Buletti の展示車",
    prizeNote: "Grand Hotel に飾られている車",
    steps: ["エキゾチックの Jammer を手に入れる", "Grand Hotel の展示車に使い、乗って街の外まで逃げる"],
    warn: "Jammer の確かな入手方法はまだ見つかっていない。始めたときと盗み終えたときの2回、街じゅうに通知が出る",
  },
];

export const ALARM_RULES = [
  "カメラは警報の元。見つけたら先に壊す",
  "電気の操作盤がある建物では、ハッキングすればカメラと警報をまとめて止められる",
  "ドアや棚は Lockpick で開ける。ガラスを割ると警報が鳴ることがある",
  "店員には銃を向け続ける。目を離すと通報される",
  "車は入る前に、逃げる方向へ向けて停めておく",
];

export function missingTools(h: Heist, have: Partial<Record<ToolId, boolean>>) {
  return h.tools.filter((t) => !have[t]);
}

// Mini Drill 代を引いた残り（確定額の下限）と、いちばんの掘り出し物が1つ出たときの残り。
// 銀行は掘り出し物＝金塊で確定額に入っているので lucky は出さない
export function netOf(h: Heist) {
  const base = h.low - (h.safes ?? 0) * MINI_PRICE;
  return { base, lucky: h.find && h.id !== "bank" ? base + h.find.value : null };
}

export function openTime(sec: number) {
  return sec < 60 ? `${sec}秒` : `${Math.floor(sec / 60)}分${sec % 60 ? `${sec % 60}秒` : ""}`;
}
