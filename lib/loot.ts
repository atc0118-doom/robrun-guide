// コレクションセット・カーゴ・鍵のデータ。数字はコミュニティの資料（GAMES.GG / Wikily / MetaForge / U4GM）調べ。
// 早期アクセス中なのでアップデートで変わることがある。
import type { Rarity } from "./items";

/* ───────── コレクションテーブル ───────── */

export type CollectionTier = "basic" | "additional" | "special" | "unique";

export const COLLECTION_TIERS: Record<
  CollectionTier,
  { label: string; en: string; crate: string; value: number; unlock: string }
> = {
  basic: { label: "ベーシック", en: "BASIC", crate: "Collection Crate", value: 50000, unlock: "テーブルを置けば最初から" },
  additional: { label: "追加", en: "ADDITIONAL", crate: "Collection Crate", value: 50000, unlock: "Additional Collection の改造" },
  special: { label: "スペシャル", en: "SPECIAL", crate: "Rare Collection Crate", value: 150000, unlock: "Special Collection の改造（地区Lv2）" },
  unique: { label: "ユニーク", en: "UNIQUE", crate: "Unique Collection Crate", value: 500000, unlock: "Unique Collection の改造（地区Lv3）" },
};

export type CollectionSet = {
  id: string;
  tier: CollectionTier;
  theme: string; // このサイトで付けた呼び名
  items: { name: string; qty?: number }[];
};

const s = (id: string, tier: CollectionTier, theme: string, items: (string | [string, number])[]): CollectionSet => ({
  id,
  tier,
  theme,
  items: items.map((i) => (Array.isArray(i) ? { name: i[0], qty: i[1] } : { name: i })),
});

export const COLLECTIONS: CollectionSet[] = [
  s("b1", "basic", "お酒", ["Black Pirate Bottle", "Severka Bottle", "Happy Forester Bottle", ["Alcohol", 10]]),
  s("b2", "basic", "車パーツ", ["Spark Plugs", "Car Headlight", "DW-04", ["Car Parts", 10]]),
  s("b3", "basic", "アウトドア", ["Field Ration", "Laser Rangefinder", "Binoculars", ["Carabiner Set", 10]]),
  s("b4", "basic", "銃の手入れ", ["Gun Cleaning Kit", "Gun Grease", "Basic Gunpowder Kit", ["Weapon Parts", 10]]),
  s("b5", "basic", "アクセサリー", ["SUGI Earrings", "PEGIUET Watch", "CHIPARDI Necklace", ["Costume Jewelry", 10]]),
  s("b6", "basic", "医療", ["Vial With Supplements", "Vial With Vaccine", "Ophthalmoscope", ["Medications", 10]]),
  s("b7", "basic", "電子機器", ["AIR-P Laptop", "G-FLOW Smartphone", "AIRHEADS Headphones", ["Electronics", 10]]),

  s("a1", "additional", "高いお酒", ["Fine Wine Bottle", "Diamond Breeze Bottle", "Omega Bottle", ["Alcohol", 10]]),
  s("a2", "additional", "カー用品", ["Cheap Car Stereo", "Affordable Dashcam", "Hanging Dice", ["Car Parts", 10]]),
  s("a3", "additional", "キャンプ", ["Camping Stove", "Snap-Snap Lighter", "Steel Carabiner", ["Carabiner Set", 10]]),
  s("a4", "additional", "道具とナイフ", ["Gyroscope", "Modern Compass", "Imperial Collectible Knife", ["Weapon Parts", 10]]),
  s("a5", "additional", "宝飾品", ["MAFFI Earrings", "ALON GIA Ring", "ALON GIA Necklace", ["Costume Jewelry", 10]]),
  s("a6", "additional", "薬と診察", ["Thermometer", "Vial With Illegal Drug", "Burex Condoms", ["Medications", 10]]),
  s("a7", "additional", "ゲームと音", ["Key-Ten-Do Console", "MS MIC Headphones", "D-MAX Smartphone", ["Electronics", 10]]),

  s("s1", "special", "趣味の品", ["CollectiToy #3 Figure", "Old Huba Cigars", "Mystic Card Chronicles Deck"]),
  s("s2", "special", "夜会の装い", ["Eclipse Bottle", "PENARAI Watch", "REFIER Necklace"]),
  s("s3", "special", "サイバーナイフ", ["Cyber Collectible Knife", "Standard Gunpowder Kit", "Reinforced Carabiner"]),
  s("s4", "special", "運転席", ["Steering Wheel", "Dashcam", "HUBRID Laptop"]),
  s("s5", "special", "像と検査", ["Deity Statue", "Vial With Liquid", "Glucometer"]),
  s("s6", "special", "ゲーマー", ["ZTX Console", "DS MAX Headphones", "MAFFI Ring"]),
  s("s7", "special", "夜の読書", ["DIGITAL SOUL Comic Book", "LACROCAS Perfume", "Zipit Condoms"]),
  s("s8", "special", "像とドライブ", ["Deity Statue", "Car Perfume", "Racer Keychain"]),
  s("s9", "special", "ポケットの酒", [["Old Pocket Bottle", 4], "Premium Multitool", ["RedOlive Lighter", 2]]),
  s("s10", "special", "銃のプロ", ["Professional Gun Cleaning Kit", "Professional Gun Grease", "Ballistic Chronograph"]),

  s("u1", "unique", "夜のナイフ", ["Nightfall Collectible Knife", "SkyDragon Lighter", "DUCHEE Perfume"]),
  s("u2", "unique", "警察署の机", ["PD STATION Laptop", "Pit Bull Bobblehead", "PRIDE Ring"]),
  s("u3", "unique", "精密な道具", ["High-precision Stove", "Joker's Choice Deck", "Refined Gunpowder Kit"]),
  s("u4", "unique", "偵察", ["Premium Car Compressor", "Tuver Phone", "Modern Tactical Binoculars"]),
  s("u5", "unique", "成金", ["Krystal Authority Bottle", "POLEX Watch", "Playgirl Condoms"]),
  s("u6", "unique", "ドローン", ["Beat Head Headphones", "Tactical Carabiner", "Drone Controller"]),
  s("u7", "unique", "エンブレム", ["MASK Comic Book", "PENARAI Necklace", "Royal Motors Emblem"]),
  s("u8", "unique", "美容", ["OPALINE Magazine", "AMINA Earrings", "Cosmetic Ampule"]),
  s("u9", "unique", "職人", ["Dental Loupes", "Synthetic Gun Grease", "Collectible Multitool"]),
  s("u10", "unique", "コラボ", ["CollectiToy x TA", "Premium Dashcam", "Eason McKinley Card"]),
];

export const TABLE_COSTS = [
  { name: "Collection Table（本体）", research: 5000, buy: 15000, note: "自分の区画に家が必要" },
  { name: "Additional Collection", research: 25000, buy: 34000, note: "追加の7セットが出る" },
  { name: "Special Collection", research: 50000, buy: 100000, note: "地区Lv2から" },
  { name: "Unique Collection", research: 100000, buy: 250000, note: "Special の後。地区Lv3から" },
];

export const COLLECTION_RULES = [
  "テーブルには種類ごとに1セットずつしか出ない。出ているセットの材料がそろったら「Pack」で箱にする",
  "「Refresh Collection」で別のセットに入れ替えられる。次に入れ替えられるのは10分後",
  "できた箱はテーブルの上に出る。どかさないと次の箱は作れない",
  "箱はカーゴ扱い。Smuggler にだけ売れて、Fence には売れない",
  "持ち運び中は警察に押収されることがある。銃を構えると落とすこともあるので車で運ぶ",
  "箱を開けても入れた物が戻るだけ。開けずに売る",
  "ワイプ（7日）でテーブルも中身も消えるので、最終日までに箱にして売り切る",
];

/* ───────── カーゴ ───────── */

export type CargoRow = {
  name: string;
  rarity: Rarity;
  value: number; // Smuggler の買取（悪名Lv1）
  cop: number; // 警官が押収したときの報酬
  open?: string; // 作業台で開くまでの時間
  bench?: "cargo" | "lab";
  note?: string;
};

export const CARGO: CargoRow[] = [
  { name: "Unique Collection Crate", rarity: "legendary", value: 500000, cop: 125000, open: "15分", bench: "cargo", note: "ユニークのコレクション箱" },
  { name: "Valuable Cargo（エキゾチック）", rarity: "exotic", value: 400000, cop: 100000, open: "30分", bench: "cargo", note: "12月18日のアップデートから、高価な積み荷イベントでまれに出る" },
  { name: "Golden Statue", rarity: "legendary", value: 250000, cop: 62500, note: "開けられない。そのまま売る" },
  { name: "Expensive Safe", rarity: "exotic", value: 200000, cop: 50000, open: "1時間", bench: "cargo", note: "高級金庫" },
  { name: "Rare Collection Crate", rarity: "epic", value: 150000, cop: 60000, open: "15分", bench: "cargo", note: "スペシャルのコレクション箱" },
  { name: "Valuable Cargo（レジェンダリー）", rarity: "legendary", value: 150000, cop: 25000, open: "30分", bench: "cargo", note: "高価な積み荷イベントの荷" },
  { name: "Weapon Parts Box", rarity: "legendary", value: 120000, cop: 30000, open: "30分", bench: "cargo" },
  { name: "Portable Safe", rarity: "legendary", value: 100000, cop: 25000, open: "1時間", bench: "cargo", note: "持ち運べる金庫" },
  { name: "Hard Crystals（レジェンダリー）", rarity: "legendary", value: 75000, cop: 18750, open: "10秒", bench: "lab", note: "ラボの製品" },
  { name: "Closed Money Bag（レジェンダリー）", rarity: "legendary", value: 60000, cop: 15000, open: "30分", bench: "cargo" },
  { name: "Mature Bush（レジェンダリー）", rarity: "legendary", value: 60000, cop: 15000, note: "育ちきった株。そのまま売る" },
  { name: "Perfect Powder Bag", rarity: "legendary", value: 60000, cop: 15000, open: "30分", bench: "cargo" },
  { name: "Collection Crate", rarity: "uncommon", value: 50000, cop: 12500, open: "15分", bench: "cargo", note: "ベーシック・追加のコレクション箱" },
  { name: "Hard Crystals（エピック）", rarity: "epic", value: 45000, cop: 11250, open: "10秒", bench: "lab" },
  { name: "Mature Bush（エピック）", rarity: "epic", value: 45000, cop: 11250 },
  { name: "New Year's Gift Cargo（エピック）", rarity: "epic", value: 40000, cop: 10000, open: "30分", bench: "cargo", note: "クリスマスアップデートで追加。プレゼント型の荷" },
  { name: "Alcohol Crate", rarity: "epic", value: 40000, cop: 10000, open: "30分", bench: "cargo", note: "お酒の箱" },
  { name: "Electronics Crate", rarity: "epic", value: 40000, cop: 10000, open: "30分", bench: "cargo", note: "電子機器の箱" },
  { name: "Equipment Crate", rarity: "epic", value: 40000, cop: 10000, open: "30分", bench: "cargo", note: "装備の箱" },
  { name: "Growing Bush（レジェンダリー）", rarity: "legendary", value: 40000, cop: 10000, note: "育っている途中の株" },
  { name: "Jewelry Box", rarity: "epic", value: 40000, cop: 10000, open: "30分", bench: "cargo", note: "宝石箱" },
  { name: "Medications Crate", rarity: "epic", value: 40000, cop: 10000, open: "30分", bench: "cargo", note: "薬の箱" },
  { name: "Pure Powder Bag", rarity: "epic", value: 40000, cop: 10000, open: "30分", bench: "cargo" },
  { name: "Rarity Cargo", rarity: "legendary", value: 40000, cop: 12000, open: "30分", bench: "cargo" },
  { name: "Sealed Crate（エピック）", rarity: "epic", value: 40000, cop: 10000, open: "30分", bench: "cargo", note: "封をされた箱" },
  { name: "Spare Parts Crate", rarity: "epic", value: 40000, cop: 10000, open: "30分", bench: "cargo", note: "部品の箱" },
  { name: "Premium Cargo", rarity: "epic", value: 35000, cop: 10000, open: "30分", bench: "cargo", note: "密輸品を作業台で詰め直すとできる" },
  { name: "Growing Bush（エピック）", rarity: "epic", value: 30000, cop: 7500 },
  { name: "Hard Crystals（アンコモン）", rarity: "uncommon", value: 30000, cop: 7500, open: "10秒", bench: "lab" },
  { name: "Mature Bush（アンコモン）", rarity: "uncommon", value: 30000, cop: 7500 },
  { name: "Quality Reagents（エピック）", rarity: "epic", value: 30000, cop: 7500, note: "ラボの材料" },
  { name: "New Year's Gift Cargo（アンコモン）", rarity: "uncommon", value: 25000, cop: 6250, open: "30分", bench: "cargo", note: "クリスマスアップデートで追加。柄が2種類ある" },
  { name: "Blue Suitcase", rarity: "uncommon", value: 25000, cop: 6250, open: "30分", bench: "cargo", note: "青いスーツケース" },
  { name: "Red Suitcase", rarity: "uncommon", value: 25000, cop: 6250, open: "30分", bench: "cargo", note: "赤いスーツケース" },
  { name: "White Suitcase", rarity: "uncommon", value: 25000, cop: 6250, open: "30分", bench: "cargo", note: "白いスーツケース" },
  { name: "Closed Money Bag（アンコモン）", rarity: "uncommon", value: 25000, cop: 6250, open: "30分", bench: "cargo" },
  { name: "Crystalline Concentrate（レジェンダリー）", rarity: "legendary", value: 25000, cop: 6250 },
  { name: "Powder Bag", rarity: "uncommon", value: 25000, cop: 6250, open: "30分", bench: "cargo" },
  { name: "Sealed Crate（アンコモン）", rarity: "uncommon", value: 25000, cop: 6250, open: "30分", bench: "cargo" },
  { name: "Growing Bush（アンコモン）", rarity: "uncommon", value: 20000, cop: 5000 },
  { name: "Quality Reagents（アンコモン）", rarity: "uncommon", value: 20000, cop: 5000 },
  { name: "Crystalline Concentrate（エピック）", rarity: "epic", value: 15000, cop: 3750 },
  { name: "Contraband Cargo", rarity: "uncommon", value: 10000, cop: 4000, open: "30分", bench: "cargo", note: "Lenny から買える密輸品。詰め直すと Premium Cargo に" },
  { name: "Crystalline Concentrate（アンコモン）", rarity: "uncommon", value: 10000, cop: 2500 },
];

export const CARGO_HOWTO = [
  { h: "手に入れる", list: ["高価な積み荷イベント（Valuable Cargo）で、周りの敵を片付けて車に積む。12月18日からは、まれに$400,000のエキゾチックの荷が出る", "強盗中の棚や部屋から出ることがある。街にはランダムに荷が出る場所が170か所ほどあり、ワイプごとに中身が変わる", "Lenny から密輸品（Contraband）を買い、作業台で Premium Cargo に詰め直す", "コレクションテーブルで箱を作る・栽培やラボで作る"] },
  { h: "運ぶ", list: ["持っている間は銃がうまく使えない。空いているカーゴ枠がある車に積む", "車のカーゴ枠はルーフラックなどのパーツで増やせる", "警官に押収されると、警官側に報酬が入る（上の表の「押収」）"] },
  { h: "売る・開ける", list: ["売り先は Smuggler だけ。悪名レベルで +5%〜+25% 上がる", "多くの箱は作業台で開けられる。中身は運しだいなので、確実に稼ぐならそのまま売る", "コレクション箱は開けても入れた物が戻るだけ"] },
];

/* ───────── 鍵とカード ───────── */

export type KeyRow = { district: "Sunny Beach" | "Downtown" | "Loraine Hills" | "Looty Bay"; place: string; opens: string; rarity?: Rarity; price?: number };

export const SAFE_KEYS: KeyRow[] = [
  { district: "Sunny Beach", place: "Seasons Hotel", opens: "小さな金庫" },
  { district: "Sunny Beach", place: "Reef Hotel", opens: "小さな金庫" },
  { district: "Sunny Beach", place: "薬局", opens: "小さな金庫" },
  { district: "Sunny Beach", place: "コンビニ", opens: "小さな金庫" },
  { district: "Sunny Beach", place: "電器店", opens: "小さな金庫" },
  { district: "Sunny Beach", place: "Ocean Breeze Cafe", opens: "桟橋のカフェの厨房の金庫" },
  { district: "Sunny Beach", place: "ストリップクラブ", opens: "上の階の壁金庫" },
  { district: "Downtown", place: "北のコンビニ", opens: "北東の店の金庫" },
  { district: "Downtown", place: "中央のコンビニ", opens: "小さな金庫" },
  { district: "Downtown", place: "薬局", opens: "小さな金庫" },
  { district: "Downtown", place: "Rusty Burgers Cafe", opens: "小さな金庫" },
  { district: "Downtown", place: "ガソリンスタンド", opens: "1階のレジ近くの金庫" },
  { district: "Loraine Hills", place: "邸宅（Mansion）", opens: "小さな金庫" },
  { district: "Loraine Hills", place: "コテージ4号（南東）", opens: "小さな金庫" },
];

export const ROOM_KEYS: KeyRow[] = [
  { district: "Sunny Beach", place: "銃砲店（西）", opens: "店の中の鍵付き部屋", rarity: "epic", price: 2250 },
  { district: "Sunny Beach", place: "装備店（西）", opens: "店の中の鍵付き部屋", rarity: "epic", price: 2100 },
  { district: "Sunny Beach", place: "薬局", opens: "鍵付き部屋", rarity: "epic", price: 2570 },
  { district: "Sunny Beach", place: "コンビニ", opens: "鍵付き部屋", rarity: "epic", price: 2880 },
  { district: "Sunny Beach", place: "Reef Hotel", opens: "ホテルの一室", rarity: "epic", price: 2370 },
  { district: "Sunny Beach", place: "ストリップクラブ VIP ルーム", opens: "VIP ルーム", rarity: "legendary", price: 2570 },
  { district: "Downtown", place: "銃砲店（東）", opens: "店の中の鍵付き部屋", rarity: "epic", price: 2650 },
  { district: "Downtown", place: "装備店（東）", opens: "店の中の鍵付き部屋", rarity: "epic", price: 2250 },
  { district: "Downtown", place: "薬局", opens: "鍵付き部屋", rarity: "epic", price: 2450 },
  { district: "Downtown", place: "北東のコンビニ", opens: "鍵付き部屋", rarity: "epic", price: 2350 },
  { district: "Downtown", place: "ガソリンスタンド（左の隠し部屋）", opens: "隠し部屋", rarity: "epic", price: 2700 },
  { district: "Downtown", place: "ガソリンスタンド（右の隠し部屋）", opens: "隠し部屋", rarity: "legendary", price: 5820 },
  { district: "Loraine Hills", place: "コテージ5号（南）", opens: "1階の部屋", rarity: "epic", price: 2340 },
];

export const KEYCARDS: KeyRow[] = [
  { district: "Sunny Beach", place: "Grand Hotel（北側）", opens: "秘密の倉庫（展示車のところではない）", rarity: "legendary", price: 5620 },
  { district: "Looty Bay", place: "警察署（中央の島）", opens: "鍵付きの部屋。ドアにカードの表示はない", rarity: "legendary", price: 4620 },
  { district: "Loraine Hills", place: "コテージ3号（北東）", opens: "地下室（4mほど下）", rarity: "legendary", price: 5100 },
  { district: "Looty Bay", place: "美術館（中央の島の南）", opens: "1階の金庫室", rarity: "legendary", price: 4320 },
];

export const ID_CARDS = [
  { name: "Police Station Armory ID", opens: "警察署の地下の武器庫", cost: "証拠品（Evidence）20個", note: "証拠品はエピックで、1マスに10個まで重なる" },
  { name: "Bank Gold Vault ID", opens: "銀行の奥の金塊の金庫", cost: "Deposit Box Keys のセット1つ（60ポイント分）", note: "セットは Shipments で $100,000（集落Lv3・USBハッキングツールが必要）" },
];

export const KEY_RULES = [
  "鍵を使えるのは犯罪者だけ。マスクをかぶってから使う",
  "全部で33種類（金庫の鍵14・部屋の鍵13・キーカード4・IDカード2）。どれもお店では買えない",
  "IDカード以外は棚や金庫などからランダムに出る。小さな金庫から別の鍵が出ることもある",
  "IDカードの2枚は Lenny's Motel の怪しいドア（Suspicious Door）で物々交換",
  "部屋に入れても、中の重い金庫には Mini Drill が要る（1台$18,000、1つ60秒ほど）",
  "鍵付き部屋のパソコンからは USB ポイントが1〜2たまる。USBハッキングツールは5ポイントで満タン",
  "ピッキング（Lockpick）やマスターキーでは、この33か所は開かない",
  "使わない鍵は Fence に売れる。金庫の鍵は悪名Lv1で1本$500",
  "死ぬと持っている鍵はなくなる。ワイプでも消える",
];
