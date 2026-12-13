// 装備（アーマー・プレート・バッグ・ポーチ・薬）と特殊アイテムのデータ。変わったらここを直す。

export type GearRow = {
  name: string;
  ja: string;
  rarity: "common" | "uncommon" | "epic" | "legendary" | "exotic";
  effect: string;
  research: number | null;
  buy: number | null;
  sell?: number;
  tier: 0 | 1 | 2 | 3 | null; // 必要な区域レベル（0は不問）
  req?: string;
  note?: string;
};

export const ARMORS: GearRow[] = [
  { name: "Light Body Armor", ja: "ライト", rarity: "common", effect: "防御 25（1段）", research: 5000, buy: 4000, sell: 1600, tier: 0, req: "なし" },
  { name: "Medium Body Armor", ja: "ミディアム", rarity: "uncommon", effect: "防御 50（2段）", research: 15000, buy: 15000, sell: 6000, tier: 1, req: "Light" },
  { name: "Assault Body Armor", ja: "アサルト", rarity: "epic", effect: "防御 75（3段）", research: 250000, buy: 70000, sell: 28000, tier: 2, req: "Medium" },
  { name: "Heavy Body Armor", ja: "ヘビー", rarity: "legendary", effect: "防御 100（4段）", research: 500000, buy: 140000, sell: 56000, tier: 3, req: "Assault" },
  {
    name: "Bastion Body Armor",
    ja: "バスティオン",
    rarity: "exotic",
    effect: "防御 100（4段）＋受けるダメージ25%減",
    research: null,
    buy: null,
    sell: 140000,
    tier: null,
    note: "研究も購入もできない。拾うだけ",
  },
];

export const PLATES: GearRow[] = [
  { name: "Steel Plate（小）", ja: "鉄板（小）", rarity: "uncommon", effect: "アーマーを1段回復・使用1.3秒", research: 5000, buy: 1000, sell: 400, tier: 0, req: "Light Body Armor" },
  { name: "Steel Plate（大）", ja: "鉄板（大）", rarity: "legendary", effect: "アーマーを2段回復・使用1.6秒", research: 100000, buy: 5000, sell: 2000, tier: 3, req: "鉄板（小）" },
];

export const BAGS: GearRow[] = [
  { name: "Sports Bag（2段）", ja: "スポーツバッグ", rarity: "uncommon", effect: "持ち物 +2段", research: 5000, buy: 5000, sell: 2000, tier: 0, req: "なし" },
  { name: "Sports Bag（4段）", ja: "スポーツバッグ", rarity: "epic", effect: "持ち物 +4段", research: 35000, buy: 15000, sell: 6000, tier: 2, req: "2段のバッグ" },
  { name: "Sports Bag（6段）", ja: "スポーツバッグ", rarity: "legendary", effect: "持ち物 +6段", research: 150000, buy: 40000, sell: 16000, tier: 3, req: "4段のバッグ" },
];

export const POUCHES: GearRow[] = [
  { name: "Versatile Pouch（1）", ja: "ポーチ", rarity: "common", effect: "すぐ使えるポケット 1つ", research: 5000, buy: 250, sell: 100, tier: 0, req: "なし" },
  { name: "Versatile Pouch（2）", ja: "ポーチ", rarity: "uncommon", effect: "すぐ使えるポケット 2つ", research: 10000, buy: 1200, sell: 480, tier: 1, req: "1ポケット" },
  { name: "Versatile Pouch（3）", ja: "ポーチ", rarity: "epic", effect: "すぐ使えるポケット 3つ", research: 25000, buy: 2700, sell: 1080, tier: 2, req: "2ポケット" },
  { name: "Versatile Pouch（4）", ja: "ポーチ", rarity: "legendary", effect: "すぐ使えるポケット 4つ", research: 50000, buy: 12000, sell: 4800, tier: 3, req: "3ポケット" },
];

export const MEDS: GearRow[] = [
  { name: "AFAK", ja: "救急キット", rarity: "uncommon", effect: "体力 100 回復・使用9秒（使用中は動けない）", research: null, buy: 500, tier: null },
  { name: "Painkillers", ja: "鎮痛剤", rarity: "uncommon", effect: "体力 25 回復・使用1.8秒（動きながら使える）", research: null, buy: 500, tier: null },
  { name: "Painkillers", ja: "鎮痛剤（強）", rarity: "epic", effect: "体力 40 回復・使用1.8秒（動きながら使える）", research: null, buy: 1600, tier: null },
  { name: "Injector", ja: "注射", rarity: "epic", effect: "5回に分けて計40回復・使用0.9秒", research: null, buy: 2000, tier: null },
  { name: "Injector", ja: "注射（強）", rarity: "legendary", effect: "5回に分けて計80回復・使用0.9秒", research: null, buy: 6000, tier: null },
];

export const GEAR_NOTES = [
  "体力は100。アーマーは体力より先にダメージを受け止める",
  "鉄板はアーマーが減っているときだけ使える。動きながら使えて、ジャンプしても中断されない",
  "バッグは身を守らない。どれだけ盗品を持ち帰れるかが決まる。カーゴはバッグではなく車のトランクに入れる",
  "犯罪者として死ぬと、持ち物は全部失う",
  "逮捕・投降のときは、身に着けた装備は残るが、バッグの中身は失う。バッグごと警官に没収されることもある",
  "倒れるたびに装備の耐久が減る。今のところ修理する方法はない",
  "Bastion 以外は Shipments で研究して、Black Market で買う",
];

// ---------- 特殊アイテム ----------

export const ACTION_CAMERAS = [
  { level: "Lv1", rarity: "アンコモン", notoriety: "悪名Lv2から", points: 40, full: 50000, empty: 1500, research: "$5,000", buy: "$15,000" },
  { level: "Lv2", rarity: "エピック", notoriety: "悪名Lv3から", points: 70, full: 100000, empty: 3000, research: "—", buy: "—" },
  { level: "Lv3", rarity: "レジェンダリー", notoriety: "—", points: 100, full: 200000, empty: 5000, research: "$80,000", buy: "$50,000" },
];

export const ACTION_CAMERA_NOTES = [
  "バッグに入れたまま、街で決まった犯罪（金庫や戸棚を漁るなど）をするとポイントがたまる",
  "ポイントがたまるのは、カメラごとに決まった悪名レベル以上のときだけ",
  "満タンになると「満タンのカメラ」に変わり、Fence に高く売れる",
  "エピック（Lv2）の満タンは、バーターで Decoder や Drill と交換することもできる",
  "大きさは2×1マス。マスクを着けたまま死ぬとバッグごと失うので、満タン間近は無理をしない",
  "Lv3 を買うには、区域レベル III に住んでいて、Lv2 を解放している必要がある",
];

export const LOTTERY = {
  unused: 40,
  prizes: [
    { rarity: "コモン", price: 1 },
    { rarity: "エピック", price: 10000 },
    { rarity: "レジェンダリー", price: 250000 },
    { rarity: "エキゾチック", price: 1000000 },
  ],
  notes: [
    "1×1マスのアンコモン。Looty Bay の戸棚や金庫から出る",
    "持ち物から「使う」を選ぶと、その場で4種類のどれかの当たり券に変わる。お金も時間もかからない",
    "使わずに売ると$40だけ。使って損するのは最大でも$39なので、必ず使ってから売る",
    "当たり券は Fence（$マークのバン）か Sales Center で売る。悪名が高いほど高く売れる",
    "当たる確率は公表されていない",
  ],
};

export const CASINO_NOTES = [
  "ルーレットは Lenny's Motel にある。Lenny's Motel は撃ち合いのできない安全地帯",
  "テーブルで現金をチップ（Poker Chips）に替えて賭ける。口座に入れたきれいなお金は替えられない",
  "チップは 1・5・25・50・100 の5種類。街で漁って見つかることもある",
  "勝ったチップは Lenny's Motel で現金に戻す",
  "ルーレットは 0〜36 の37マス。0 があるぶん、賭け金の約2.7%が胴元の取り分になるので、続けるほど少しずつ負ける",
  "必勝法はない。賭ける前に「ここまで負けたらやめる」額を決めておく",
];

export const OTHER_SPECIALS = [
  { name: "crypto_wallet", ja: "暗号資産ウォレット", text: "1×1マス・10個まで重ねられる。Fence に約$4,000で売れる" },
  { name: "Cargo Sheet", ja: "カーゴシート", text: "書き込んだ（満タンの）カーゴシートは Fence に売れる" },
  { name: "Bank Money Bag", ja: "銀行の現金袋", text: "レジェンダリーのカーゴ。染料パック入りなので、開けるには専用の作業台が必要。そのまま納品すると$60,000" },
];
