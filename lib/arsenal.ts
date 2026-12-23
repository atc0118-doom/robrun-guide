// 武器と車両のデータ（コミュニティのデータベース調べ）。アップデートで変わったらここを直す。

export type WeaponType = "rifle" | "smg" | "shotgun" | "pistol";

export const WEAPON_TYPES: Record<WeaponType, string> = {
  rifle: "ライフル",
  smg: "SMG",
  shotgun: "ショットガン",
  pistol: "ピストル",
};

// research = そのMkの研究費。buy = 購入価格（Black Market）。tier = 買える区域レベル（0は区域不問）
// jail = 必要な刑期（年）。lootOnly = 拾うだけで買えない
export type Weapon = {
  name: string;
  mk: number;
  type: WeaponType;
  dmg: number;
  pellets?: number;
  rpm: number;
  mag: number;
  research: number | null;
  buy: number | null;
  tier: 0 | 1 | 2 | 3 | null;
  jail?: number;
  req: string;
  lootOnly?: boolean;
};

export const WEAPONS: Weapon[] = [
  { name: "KL-545", mk: 1, type: "rifle", dmg: 15, rpm: 600, mag: 30, research: 25000, buy: 6000, tier: 1, req: "なし" },
  { name: "KL-545", mk: 2, type: "rifle", dmg: 15, rpm: 600, mag: 30, research: 50000, buy: 6000, tier: 1, req: "KL-545 Mk1" },
  { name: "KL-545", mk: 3, type: "rifle", dmg: 15, rpm: 600, mag: 45, research: 100000, buy: 6000, tier: 2, req: "KL-545 Mk2" },
  { name: "STAR-H", mk: 1, type: "rifle", dmg: 21, rpm: 500, mag: 20, research: 100000, buy: 27500, tier: 2, jail: 180, req: "KL-545 Mk1" },
  { name: "STAR-H", mk: 2, type: "rifle", dmg: 21, rpm: 500, mag: 20, research: 200000, buy: 27500, tier: 2, jail: 190, req: "STAR-H Mk1" },
  { name: "STAR-H", mk: 3, type: "rifle", dmg: 21, rpm: 500, mag: 40, research: 400000, buy: 27500, tier: 3, jail: 200, req: "STAR-H Mk2" },
  { name: "RC 5.56", mk: 1, type: "rifle", dmg: 16, rpm: 667, mag: 30, research: 200000, buy: 32000, tier: 2, req: "KL-545 Mk1" },
  { name: "RC 5.56", mk: 2, type: "rifle", dmg: 16, rpm: 667, mag: 30, research: 400000, buy: 32000, tier: 2, req: "RC 5.56 Mk1" },
  { name: "RC 5.56", mk: 3, type: "rifle", dmg: 16, rpm: 667, mag: 50, research: 800000, buy: 32000, tier: 3, req: "RC 5.56 Mk2" },
  { name: "SR Reaper", mk: 1, type: "rifle", dmg: 17, rpm: 750, mag: 20, research: 400000, buy: 120000, tier: 3, req: "RC 5.56 Mk1" },
  { name: "SR Reaper", mk: 2, type: "rifle", dmg: 17, rpm: 750, mag: 20, research: 800000, buy: 120000, tier: 3, req: "SR Reaper Mk1" },
  { name: "SR Reaper", mk: 3, type: "rifle", dmg: 17, rpm: 750, mag: 40, research: 1600000, buy: 120000, tier: 3, req: "SR Reaper Mk2" },
  { name: "DRM-14", mk: 1, type: "rifle", dmg: 34, rpm: 240, mag: 10, research: 200000, buy: 103500, tier: 3, jail: 950, req: "RC 5.56 Mk1" },
  { name: "DRM-14", mk: 2, type: "rifle", dmg: 34, rpm: 240, mag: 10, research: 400000, buy: 103500, tier: 3, jail: 975, req: "DRM-14 Mk1" },
  { name: "DRM-14", mk: 3, type: "rifle", dmg: 34, rpm: 240, mag: 20, research: 800000, buy: 103500, tier: 3, jail: 1000, req: "DRM-14 Mk2" },
  { name: "LM 249", mk: 2, type: "rifle", dmg: 18, rpm: 706, mag: 200, research: null, buy: null, tier: null, req: "拾うだけ", lootOnly: true },
  { name: "MC-10", mk: 1, type: "smg", dmg: 12, rpm: 667, mag: 20, research: 15000, buy: 3500, tier: 0, req: "なし" },
  { name: "MC-10", mk: 2, type: "smg", dmg: 12, rpm: 667, mag: 20, research: 30000, buy: 3500, tier: 1, req: "MC-10 Mk1" },
  { name: "MC-10", mk: 3, type: "smg", dmg: 12, rpm: 667, mag: 40, research: 60000, buy: 3500, tier: 2, req: "MC-10 Mk2" },
  { name: "CB45", mk: 1, type: "smg", dmg: 14, rpm: 545, mag: 25, research: 15000, buy: 3780, tier: 1, jail: 15, req: "MC-10 Mk1" },
  { name: "CB45", mk: 2, type: "smg", dmg: 14, rpm: 545, mag: 25, research: 30000, buy: 3780, tier: 1, jail: 25, req: "CB45 Mk1" },
  { name: "CB45", mk: 3, type: "smg", dmg: 14, rpm: 545, mag: 40, research: 60000, buy: 3780, tier: 2, jail: 35, req: "CB45 Mk2" },
  { name: "JP-7", mk: 1, type: "smg", dmg: 15, rpm: 750, mag: 25, research: 160000, buy: 29000, tier: 2, req: "MC-10 Mk1" },
  { name: "JP-7", mk: 2, type: "smg", dmg: 15, rpm: 750, mag: 25, research: 320000, buy: 29000, tier: 2, req: "JP-7 Mk1" },
  { name: "JP-7", mk: 3, type: "smg", dmg: 15, rpm: 750, mag: 40, research: 640000, buy: 29000, tier: 3, req: "JP-7 Mk2" },
  { name: "AP Scalar", mk: 1, type: "smg", dmg: 14, rpm: 1000, mag: 25, research: 400000, buy: 115000, tier: 3, req: "JP-7 Mk1" },
  { name: "AP Scalar", mk: 2, type: "smg", dmg: 14, rpm: 1000, mag: 25, research: 800000, buy: 115000, tier: 3, req: "AP Scalar Mk1" },
  { name: "AP Scalar", mk: 3, type: "smg", dmg: 14, rpm: 1000, mag: 45, research: 1600000, buy: 115000, tier: 3, req: "AP Scalar Mk2" },
  { name: "PDW90", mk: 1, type: "smg", dmg: 13, rpm: 857, mag: 50, research: null, buy: null, tier: null, req: "拾うだけ", lootOnly: true },
  { name: "Harris 500", mk: 1, type: "shotgun", dmg: 9, pellets: 8, rpm: 120, mag: 5, research: 15000, buy: 3500, tier: 0, req: "なし" },
  { name: "Harris 500", mk: 2, type: "shotgun", dmg: 9, pellets: 8, rpm: 120, mag: 5, research: 30000, buy: 3500, tier: 1, req: "Harris 500 Mk1" },
  { name: "Harris 500", mk: 3, type: "shotgun", dmg: 9, pellets: 8, rpm: 120, mag: 7, research: 60000, buy: 3500, tier: 2, req: "Harris 500 Mk2" },
  { name: "ORDR-12", mk: 1, type: "shotgun", dmg: 9, pellets: 8, rpm: 171, mag: 6, research: 160000, buy: 28000, tier: 2, req: "Harris 500 Mk1" },
  { name: "ORDR-12", mk: 2, type: "shotgun", dmg: 9, pellets: 8, rpm: 171, mag: 6, research: 320000, buy: 28000, tier: 2, req: "ORDR-12 Mk1" },
  { name: "ORDR-12", mk: 3, type: "shotgun", dmg: 9, pellets: 8, rpm: 171, mag: 8, research: 640000, buy: 28000, tier: 3, req: "ORDR-12 Mk2" },
  { name: "TAG-12K", mk: 1, type: "shotgun", dmg: 9, pellets: 8, rpm: 240, mag: 5, research: 400000, buy: 110000, tier: 3, req: "ORDR-12 Mk1" },
  { name: "TAG-12K", mk: 2, type: "shotgun", dmg: 9, pellets: 8, rpm: 240, mag: 5, research: 800000, buy: 110000, tier: 3, req: "TAG-12K Mk1" },
  { name: "TAG-12K", mk: 3, type: "shotgun", dmg: 9, pellets: 8, rpm: 240, mag: 8, research: 1600000, buy: 110000, tier: 3, req: "TAG-12K Mk2" },
  { name: "DP-9", mk: 1, type: "pistol", dmg: 18, rpm: 333, mag: 14, research: 0, buy: 300, tier: 0, req: "なし" },
  { name: "DP-9", mk: 2, type: "pistol", dmg: 18, rpm: 333, mag: 14, research: 25000, buy: 300, tier: 1, req: "DP-9 Mk1" },
  { name: "LBR-44", mk: 1, type: "pistol", dmg: 34, rpm: 200, mag: 6, research: 100000, buy: 20000, tier: 2, req: "DP-9 Mk1" },
  { name: "LBR-44", mk: 2, type: "pistol", dmg: 34, rpm: 200, mag: 6, research: 200000, buy: 20000, tier: 2, req: "LBR-44 Mk1" },
  { name: "Vulture 50", mk: 1, type: "pistol", dmg: 36, rpm: 240, mag: 7, research: 300000, buy: 50000, tier: 3, req: "LBR-44 Mk1" },
  { name: "Vulture 50", mk: 2, type: "pistol", dmg: 36, rpm: 240, mag: 7, research: 600000, buy: 50000, tier: 3, req: "Vulture 50 Mk1" },
];

// 1秒あたりのダメージ（弾がすべて当たった場合）
export function dps(w: Weapon) {
  return Math.round(((w.dmg * (w.pellets ?? 1) * w.rpm) / 60) * 10) / 10;
}

export const WEAPON_NOTES = [
  "初心者の1本目は KL-545 Mk1。研究$25,000・1丁$6,000と安く、遠くまで戦える",
  "Mk を上げてもダメージと連射速度は同じ。増えるのは主にマガジンの弾数と、ダメージが落ちにくい距離",
  "Mk1 の多くは街の Arms Dealer でも買えるが、Black Market の3倍の値段",
  "ショットガンは屋内の近距離向け。遠いとほとんど当たらない",
  "DRM-14 は刑期950年以上が必要。刑期は12月4日から1サーバー40年までしか増えない",
];

// 車体の形（イラスト用）。コミュニティで言われている見た目のタイプ
export type BodyType = "hatchback" | "compact" | "sedan" | "van" | "pickup" | "suv" | "muscle" | "supercar" | "heli" | "police";

export type Car = {
  name: string;
  body?: BodyType;
  role: string;
  kmh: number; // 改造なしの最高速
  speed: number;
  accel: number;
  handling: number;
  trunk: number;
  cargo: number;
  research: number;
  buy: number;
  req: string;
  bagSlots: number; // トランクバッグを付けられる数
  rackSlots: number; // カーゴラックを付けられる数
};

export const CARS: Car[] = [
  { name: "Fukurou Tensa", body: "compact", role: "安い最初の1台", kmh: 84, speed: 30, accel: 40, handling: 30, trunk: 2, cargo: 1, research: 50000, buy: 200000, req: "なし", bagSlots: 1, rackSlots: 1 },
  { name: "Longhorn Van", body: "van", role: "荷物が多く積める", kmh: 76, speed: 30, accel: 20, handling: 30, trunk: 8, cargo: 6, research: 50000, buy: 180000, req: "なし", bagSlots: 2, rackSlots: 3 },
  { name: "Royal E", body: "sedan", role: "街乗りのバランス型", kmh: 91, speed: 62, accel: 70, handling: 50, trunk: 3, cargo: 2, research: 200000, buy: 1000000, req: "Fukurou Tensa", bagSlots: 1, rackSlots: 1 },
  { name: "Longhorn Titan", body: "pickup", role: "カーゴ運び", kmh: 88, speed: 55, accel: 45, handling: 60, trunk: 6, cargo: 6, research: 200000, buy: 900000, req: "—", bagSlots: 2, rackSlots: 1 },
  { name: "Royal J", body: "suv", role: "なんでもこなす", kmh: 90, speed: 65, accel: 85, handling: 60, trunk: 6, cargo: 4, research: 500000, buy: 4000000, req: "Longhorn Titan", bagSlots: 3, rackSlots: 2 },
  { name: "Longhorn Wild", body: "muscle", role: "速いが曲がりにくい", kmh: 106, speed: 75, accel: 90, handling: 20, trunk: 3, cargo: 1, research: 500000, buy: 4500000, req: "—", bagSlots: 1, rackSlots: 1 },
  { name: "Buletti Soltempra", body: "supercar", role: "最速の逃走車", kmh: 115, speed: 90, accel: 95, handling: 40, trunk: 2, cargo: 0, research: 2000000, buy: 10000000, req: "Longhorn Wild", bagSlots: 1, rackSlots: 0 },
];

export const RENTAL = {
  name: "Fukurou Spark",
  body: "hatchback" as BodyType,
  kmh: 76,
  where: "いちばん近い Parking Terminal",
  price: "無料",
  rules: [
    "性能：最高速 76km/h、2人乗り、トランク12マス（6マス×2段）、カーゴ枠1。いちばん安い Fukurou Tensa（84km/h）より少し遅い",
    "自分の車（使える車）を持っていないときだけ借りられる",
    "チュートリアルでは Lenny's Motel で借りる流れになっている",
    "改造（アップグレード）はできない。改造できるのは自分の車だけ",
    "自分の車を手に入れると、レンタカーは回収される。トランクに入れていた物はその場に落ちるので、先に出しておく",
    "最初はレンタカーで十分。お金は区画や栽培に回して、車は稼げるようになってから",
  ],
};

export type OtherVehicle = { name: string; body?: BodyType; kind: string; price: string; rules: string[] };

export const OTHER_VEHICLES: OtherVehicle[] = [
  {
    name: "Romanov R8",
    body: "heli",
    kind: "ヘリコプター（エキゾチック）",
    price: "キー $10,000,000・研究 $2,000,000",
    rules: [
      "買えるのは拠点が中央の地区（Highlands）にある人だけ。拾って手に入ることもある",
      "置き場に Helipad が必要（研究 $200,000・購入 $500,000。Large Car Garage の次）",
    ],
  },
  {
    name: "パトカー",
    body: "police",
    kind: "警官専用",
    price: "買えない",
    rules: ["警官として出勤すると、Looty Bay の警察署でそのシフトの間だけ支給される", "12月18日の更新で、普通のパトカーは4人乗りから2人乗りになった。4人で動くなら2台いる"],
  },
];

export type CarPart = { name: string; group: "speed" | "accel" | "handling" | "trunk" | "cargo" | "other"; effect: string; research: number; buy: number; tier: 1 | 2 | 3 };

export const PART_GROUPS: Record<CarPart["group"], string> = {
  speed: "最高速",
  accel: "加速",
  handling: "ハンドリング",
  trunk: "トランク",
  cargo: "カーゴ",
  other: "その他",
};

export const CAR_PARTS: CarPart[] = [
  { name: "ECU", group: "speed", effect: "最高速アップ", research: 30000, buy: 14000, tier: 1 },
  { name: "Improved ECU", group: "speed", effect: "最高速アップ（中）", research: 160000, buy: 75000, tier: 2 },
  { name: "High-performance ECU", group: "speed", effect: "最高速アップ（大）", research: 260000, buy: 330000, tier: 3 },
  { name: "Turbo Kit", group: "accel", effect: "加速アップ", research: 110000, buy: 79500, tier: 2 },
  { name: "Improved Turbo Kit", group: "accel", effect: "加速アップ（大）", research: 210000, buy: 238000, tier: 3 },
  { name: "Intercooler", group: "accel", effect: "加速アップ", research: 120000, buy: 72000, tier: 2 },
  { name: "Improved Intercooler", group: "accel", effect: "加速アップ（大）", research: 200000, buy: 270000, tier: 3 },
  { name: "Steering Rack", group: "handling", effect: "ハンドリングアップ", research: 100000, buy: 68000, tier: 2 },
  { name: "Reinforced Steering Rack", group: "handling", effect: "ハンドリングアップ（大）", research: 220000, buy: 270000, tier: 3 },
  { name: "Racing Rotor", group: "handling", effect: "ハンドリングアップ", research: 100000, buy: 61500, tier: 2 },
  { name: "Trunk Bags", group: "trunk", effect: "トランク +1段", research: 20000, buy: 1200, tier: 1 },
  { name: "Large Trunk Bags", group: "trunk", effect: "トランク +2段", research: 130000, buy: 70500, tier: 2 },
  { name: "Spacious Trunk Bags", group: "trunk", effect: "トランク +3段", research: 220000, buy: 270000, tier: 3 },
  { name: "Cargo Rack", group: "cargo", effect: "カーゴ +1枠", research: 150000, buy: 86500, tier: 2 },
  { name: "Reinforced Cargo Rack", group: "cargo", effect: "カーゴ +2枠", research: 250000, buy: 350000, tier: 3 },
  { name: "Police Radio", group: "other", effect: "近くのパトカーと街のイベント情報が見える", research: 200000, buy: 300000, tier: 3 },
];

export const CUSTOM_NOTES = [
  "パーツは拠点のノートPCで買い、Shipments で研究して解放する。パーツはそれに合う車を解放したあとに解放される",
  "付け方：車のボンネットを開けて、バッグからパーツを枠にドラッグするだけ。車のキーカードに新しい性能が出る",
  "付けたパーツは、死んでも車に残る。お金の使い道としては安全なほう（ワイプではなくなる）",
  "改造できるのは自分の車だけ。レンタカーには付けられない",
  "トランクバッグとカーゴラックは、車ごとに付けられる数が決まっている（下の表）",
  "Longhorn Van にカーゴラック（Reinforced）を3つ付けると、カーゴを12個積める",
  "見た目（スキン）を変えると、トランクの中身がリセットされる。変える前にトランクを空にしておく",
];

export const CAR_NOTES = [
  "自分の車を持つには、区画に家かガレージが必要。車のキーはキーロッカーにしまう",
  "車は研究したあと Trade Laptop で買う",
  "持っている車もワイプ（Federal Raid）でなくなる",
];
