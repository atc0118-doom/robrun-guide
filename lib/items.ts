// アイテムの売値（ノトリアティLv1の目安、ドル）。コミュニティのデータベース調べ。
// アップデートで変わったらここを書き換える。全アイテムではなく、よく見るものを中心に収録。

export type Rarity = "common" | "uncommon" | "epic" | "legendary" | "exotic";

export const RARITY: Record<Rarity, { label: string; color: string }> = {
  common: { label: "コモン", color: "#a8968c" },
  uncommon: { label: "アンコモン", color: "#7dff9a" },
  epic: { label: "エピック", color: "#c58bff" },
  legendary: { label: "レジェンダリー", color: "#ffb547" },
  exotic: { label: "エキゾチック", color: "#ff3d8b" },
};

export const CATEGORIES = [
  "宝飾品",
  "電子機器",
  "コレクション",
  "酒・タバコ",
  "車パーツ",
  "ギア",
  "医療品",
  "雑貨",
  "栽培",
  "拠点",
  "特殊",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type ItemRow = { name: string; cat: Category; rarity: Rarity; sell: number; note?: string };

export const ITEMS: ItemRow[] = [
  { name: "BIG EGG #53", cat: "宝飾品", rarity: "exotic", sell: 550000, note: "超高額。見つけたら最優先で持ち帰る" },
  { name: "WISH Ring", cat: "宝飾品", rarity: "exotic", sell: 320616, note: "1マスで超高額。宝石の陳列から出る" },
  { name: "Golden Disc", cat: "コレクション", rarity: "exotic", sell: 318180, note: "美術品・骨董のスポットから出る" },
  { name: "Harley Wanger Card", cat: "コレクション", rarity: "exotic", sell: 217320 },
  { name: "MSR PRO Laptop", cat: "電子機器", rarity: "exotic", sell: 204256, note: "電子機器のスポットから出る" },
  { name: "Diamond in Case", cat: "宝飾品", rarity: "exotic", sell: 200000 },
  { name: "Shade Collectible Knife", cat: "コレクション", rarity: "exotic", sell: 199784 },
  { name: "POLEX Watch", cat: "宝飾品", rarity: "legendary", sell: 32842 },
  { name: "Collectible Multitool", cat: "ギア", rarity: "legendary", sell: 30400 },
  { name: "PENARAI Necklace", cat: "宝飾品", rarity: "legendary", sell: 30134 },
  { name: "Nightfall Collectible Knife", cat: "コレクション", rarity: "legendary", sell: 27784 },
  { name: "OMEGA Headphones", cat: "電子機器", rarity: "epic", sell: 6264 },
  { name: "NURDAN Watch", cat: "宝飾品", rarity: "epic", sell: 5688 },
  { name: "Cyber Collectible Knife", cat: "コレクション", rarity: "epic", sell: 5248 },
  { name: "REFIER Necklace", cat: "宝飾品", rarity: "epic", sell: 5180 },
  { name: "Streamline Collectible Knife", cat: "コレクション", rarity: "epic", sell: 5008 },
  { name: "Imperial Collectible Knife", cat: "コレクション", rarity: "uncommon", sell: 504 },
  { name: "ISE S770 Camera", cat: "電子機器", rarity: "uncommon", sell: 210 },
  { name: "EOS 900 Camera", cat: "電子機器", rarity: "uncommon", sell: 156 },
  { name: "Goodhouse Toaster", cat: "雑貨", rarity: "common", sell: 198 },
  { name: "Costume Jewelry", cat: "宝飾品", rarity: "common", sell: 150 },
  { name: "Electronics", cat: "電子機器", rarity: "common", sell: 50 },
  { name: "Medications", cat: "医療品", rarity: "common", sell: 50 },
  { name: "Action Camera Lv3（満タン）", cat: "特殊", rarity: "legendary", sell: 200000, note: "犯罪行為で映像がたまる" },
  { name: "Action Camera Lv3（途中）", cat: "特殊", rarity: "legendary", sell: 5000 },
  { name: "Action Camera Lv2（満タン）", cat: "特殊", rarity: "epic", sell: 100000 },
  { name: "Action Camera Lv2（途中）", cat: "特殊", rarity: "epic", sell: 3000 },
  { name: "Action Camera Lv1（満タン）", cat: "特殊", rarity: "uncommon", sell: 50000 },
  { name: "Action Camera Lv1（途中）", cat: "特殊", rarity: "uncommon", sell: 1500 },
  { name: "Beat Head Headphones", cat: "電子機器", rarity: "legendary", sell: 34716 },
  { name: "AMINA Earrings", cat: "宝飾品", rarity: "legendary", sell: 33840 },
  { name: "Amber Shift Bottle", cat: "酒・タバコ", rarity: "legendary", sell: 27140 },
  { name: "Amethyst in Case", cat: "宝飾品", rarity: "legendary", sell: 18800 },
  { name: "Blood Pressure Monitor", cat: "医療品", rarity: "epic", sell: 5176 },
  { name: "Car Compressor", cat: "車パーツ", rarity: "epic", sell: 4960 },
  { name: "Car Stereo", cat: "車パーツ", rarity: "epic", sell: 4080 },
  { name: "Ballistics Computer", cat: "ギア", rarity: "epic", sell: 3970 },
  { name: "Ballistic Chronograph", cat: "ギア", rarity: "epic", sell: 3566 },
  { name: "Bradley Sanderson Card", cat: "コレクション", rarity: "epic", sell: 3376 },
  { name: "Bad Habit Deck", cat: "コレクション", rarity: "epic", sell: 3156 },
  { name: "Car Perfume", cat: "車パーツ", rarity: "epic", sell: 2560 },
  { name: "Aeron Collectible Knife", cat: "コレクション", rarity: "uncommon", sell: 590 },
  { name: "Binoculars", cat: "ギア", rarity: "uncommon", sell: 470 },
  { name: "ALON GIA Necklace", cat: "宝飾品", rarity: "uncommon", sell: 422 },
  { name: "AURORA MODE Magazine", cat: "コレクション", rarity: "uncommon", sell: 410 },
  { name: "AIR-P Laptop", cat: "電子機器", rarity: "uncommon", sell: 380 },
  { name: "Camping Stove", cat: "ギア", rarity: "uncommon", sell: 348 },
  { name: "AMINA Ring", cat: "宝飾品", rarity: "uncommon", sell: 344 },
  { name: "Basic Gunpowder Kit", cat: "ギア", rarity: "uncommon", sell: 330 },
  { name: "Car Headlight", cat: "車パーツ", rarity: "uncommon", sell: 330 },
  { name: "Black Pirate Bottle", cat: "酒・タバコ", rarity: "uncommon", sell: 306 },
  { name: "Affordable Dashcam", cat: "車パーツ", rarity: "uncommon", sell: 280 },
  { name: "ALON GIA Ring", cat: "宝飾品", rarity: "uncommon", sell: 258 },
  { name: "Ace's Dominion Deck", cat: "コレクション", rarity: "uncommon", sell: 236 },
  { name: "AIRHEADS Headphones", cat: "電子機器", rarity: "uncommon", sell: 230 },
  { name: "Burex Condoms", cat: "雑貨", rarity: "uncommon", sell: 230 },
  { name: "Air Freshener", cat: "車パーツ", rarity: "uncommon", sell: 180 },
  { name: "Broken Toaster", cat: "雑貨", rarity: "common", sell: 120 },
  { name: "Broken Laptop", cat: "雑貨", rarity: "common", sell: 84 },
  { name: "Alcohol", cat: "酒・タバコ", rarity: "common", sell: 50 },
  { name: "Car Parts", cat: "車パーツ", rarity: "common", sell: 50 },
  { name: "Broken Camera", cat: "雑貨", rarity: "common", sell: 48 },
  { name: "Mature Bush（成熟・レジェンダリー）", cat: "栽培", rarity: "legendary", sell: 60000, note: "Smugglerに株ごと納品。農場から無くなる" },
  { name: "Mature Bush（成熟・エピック）", cat: "栽培", rarity: "epic", sell: 45000 },
  { name: "Mature Bush（成熟・アンコモン）", cat: "栽培", rarity: "uncommon", sell: 30000 },
  { name: "Growing Bush（未熟・レジェンダリー）", cat: "栽培", rarity: "legendary", sell: 40000 },
  { name: "Growing Bush（未熟・エピック）", cat: "栽培", rarity: "epic", sell: 30000 },
  { name: "Growing Bush（未熟・アンコモン）", cat: "栽培", rarity: "uncommon", sell: 20000 },
  { name: "Harvest Bag（レジェンダリー）", cat: "栽培", rarity: "legendary", sell: 8000, note: "Fenceに売る。1株から2〜4袋" },
  { name: "Harvest Bag（エピック）", cat: "栽培", rarity: "epic", sell: 6000 },
  { name: "Harvest Bag（アンコモン）", cat: "栽培", rarity: "uncommon", sell: 4000 },
  { name: "Grow Room", cat: "拠点", rarity: "epic", sell: 40000, note: "売値は推定" },
];

// ノトリアティ（悪名）による売値アップ（レベル1〜5）
export const FENCE_BONUS = [0, 0.1, 0.2, 0.35, 0.5];
export const SMUGGLER_BONUS = [0, 0.05, 0.1, 0.15, 0.25];

// どの買い手に売るかで、かかるボーナスが違う
export function buyerOf(i: ItemRow): "fence" | "smuggler" | "none" {
  if (i.name.startsWith("Mature Bush") || i.name.startsWith("Growing Bush")) return "smuggler";
  if (i.cat === "特殊" || i.cat === "拠点") return "none";
  return "fence";
}

export function priceAt(i: ItemRow, level: number) {
  const b = buyerOf(i);
  const bonus = b === "fence" ? FENCE_BONUS[level - 1] : b === "smuggler" ? SMUGGLER_BONUS[level - 1] : 0;
  return Math.round(i.sell * (1 + bonus));
}
