// マップの略図用データ（公式画像は使わず、公開情報から位置関係だけを再現）
// 位置は公式のワールドマップ（早期アクセス前の Steam 告知）とコミュニティの解説から。変わったらここを直す。

export type Level = 1 | 2 | 3;

export const LEVELS: Record<Level, { label: string; color: string; ink: string; plot: number; settlement: number; launder: string; items: string }> = {
  1: { label: "レベル I", color: "#3ff2d7", ink: "#2a8a6f", plot: 100000, settlement: 200000, launder: "+0.15", items: "レベル I のアイテム" },
  2: { label: "レベル II", color: "#ffb547", ink: "#c27a12", plot: 800000, settlement: 2000000, launder: "+0.20", items: "レベル II のアイテムまで" },
  3: { label: "レベル III", color: "#ff3d8b", ink: "#c2185b", plot: 2000000, settlement: 6000000, launder: "+0.30", items: "レベル III のアイテムまで" },
};

export type District = { id: string; name: string; ja: string; level: Level; x: number; y: number; where: string; note?: string };

// SVG 上の中心座標（viewBox 0 0 440 320）
export const DISTRICTS: District[] = [
  { id: "highlands", name: "Highlands", ja: "ハイランズ", level: 3, x: 190, y: 165, where: "中央", note: "唯一のレベル III。ここを支配したクランのリーダーが Shadow Governor になり、ほかのクランから税を取る" },
  { id: "rivertown", name: "Rivertown", ja: "リバータウン", level: 2, x: 190, y: 95, where: "ハイランズの真北" },
  { id: "fallrock", name: "Fallrock", ja: "フォールロック", level: 2, x: 120, y: 165, where: "ハイランズの西" },
  { id: "elpeso", name: "El Peso", ja: "エル・ペソ", level: 2, x: 260, y: 165, where: "ハイランズの東" },
  { id: "dustbowl", name: "Dustbowl", ja: "ダストボウル", level: 1, x: 190, y: 36, where: "マップ最北端" },
  { id: "redstone", name: "Redstone", ja: "レッドストーン", level: 1, x: 262, y: 90, where: "北東" },
  { id: "fairfield", name: "Fairfield", ja: "フェアフィールド", level: 1, x: 50, y: 165, where: "西の端" },
  { id: "rustvale", name: "Rustvale", ja: "ラストヴェイル", level: 1, x: 125, y: 240, where: "南西" },
  { id: "loneford", name: "Loneford", ja: "ローンフォード", level: 1, x: 330, y: 135, where: "東、いちばん海に近い" },
  { id: "cascadas", name: "Cascadas", ja: "カスカダス", level: 1, x: 295, y: 245, where: "南東、Looty Bay にいちばん近い" },
];

export type Kind = "bank" | "hotel" | "jewelry" | "gun" | "equip" | "pharmacy" | "tech" | "shop" | "cafe" | "police" | "art" | "gas" | "club" | "house";

export const KINDS: Record<Kind, { glyph: string; color: string; label: string }> = {
  bank: { glyph: "$", color: "#d62828", label: "銀行" },
  jewelry: { glyph: "◆", color: "#c2185b", label: "宝石店" },
  hotel: { glyph: "H", color: "#7b3fbf", label: "ホテル" },
  gun: { glyph: "G", color: "#5a4632", label: "銃砲店" },
  equip: { glyph: "E", color: "#5a4632", label: "装備店" },
  pharmacy: { glyph: "+", color: "#2a8a6f", label: "薬局" },
  tech: { glyph: "⚡", color: "#2f5fbf", label: "家電店" },
  shop: { glyph: "C", color: "#c27a12", label: "コンビニ" },
  cafe: { glyph: "☕", color: "#8a5a2b", label: "カフェ" },
  police: { glyph: "P", color: "#2f5fbf", label: "警察" },
  art: { glyph: "A", color: "#7b3fbf", label: "美術館" },
  gas: { glyph: "⛽", color: "#c27a12", label: "ガソリンスタンド" },
  club: { glyph: "♥", color: "#c2185b", label: "クラブ" },
  house: { glyph: "⌂", color: "#7b3fbf", label: "邸宅" },
};

export type Building = { name: string; ja: string; kind: Kind; note?: string };
export type CityArea = {
  id: string;
  name: string;
  ja: string;
  where: string;
  confirmed: boolean; // 位置が資料で確認できているか
  rect: [number, number, number, number]; // x, y, w, h（viewBox 0 0 400 300）
  color: string;
  ink: string;
  buildings: Building[];
};

export const CITY: CityArea[] = [
  {
    id: "sunny",
    name: "Sunny Beach",
    ja: "サニービーチ",
    where: "西側の海沿い。リゾート街で桟橋がある",
    confirmed: true,
    rect: [40, 40, 110, 230],
    color: "#3ff2d7",
    ink: "#2a8a6f",
    buildings: [
      { name: "Grand Hotel", ja: "グランドホテル", kind: "hotel", note: "街でいちばん格式の高いホテル。展示車（Buletti）を盗む大仕事の舞台" },
      { name: "Reef Hotel", ja: "リーフホテル", kind: "hotel", note: "専用の鍵で開く鍵付きの部屋がある" },
      { name: "Seasons Hotel", ja: "シーズンズホテル", kind: "hotel" },
      { name: "Strip Club", ja: "ストリップクラブ", kind: "club" },
      { name: "Jewelry Store West", ja: "宝石店（西）", kind: "jewelry" },
      { name: "Gun Shop West", ja: "銃砲店（西）", kind: "gun" },
      { name: "Equipment Store West", ja: "装備店（西）", kind: "equip" },
      { name: "Pharmacy", ja: "薬局", kind: "pharmacy", note: "奥の部屋で栽培用の株が見つかることがある" },
      { name: "Electronics Store", ja: "家電店", kind: "tech" },
      { name: "Convenience Store", ja: "コンビニ", kind: "shop" },
      { name: "Ocean Breeze Café", ja: "オーシャンブリーズ・カフェ", kind: "cafe" },
    ],
  },
  {
    id: "loraine",
    name: "Loraine Hills",
    ja: "ロレーンヒルズ",
    where: "高級住宅街",
    confirmed: false,
    rect: [160, 40, 200, 60],
    color: "#c58bff",
    ink: "#7b3fbf",
    buildings: [
      { name: "Aristocrat's Mansion", ja: "貴族の邸宅", kind: "house" },
      { name: "Luxury Cottage", ja: "高級コテージ", kind: "house" },
      { name: "Cottages No. 3 / 4 / 5", ja: "コテージ3・4・5号", kind: "house" },
    ],
  },
  {
    id: "parkside",
    name: "Palmside",
    ja: "パームサイド",
    where: "警察署と美術館がある地区",
    confirmed: false,
    rect: [160, 110, 80, 160],
    color: "#3d7bff",
    ink: "#2f5fbf",
    buildings: [
      { name: "Police Station", ja: "警察署", kind: "police", note: "街の中央警察。証拠品保管庫に強力な武器。武器庫の扉は、証拠品20個と交換する ID カードが必要" },
      { name: "Art Gallery", ja: "美術館", kind: "art" },
    ],
  },
  {
    id: "downtown",
    name: "Downtown",
    ja: "ダウンタウン",
    where: "東側のビジネス街（銀行は街の北東寄り）",
    confirmed: true,
    rect: [250, 110, 110, 160],
    color: "#ffb547",
    ink: "#c27a12",
    buildings: [
      { name: "Looty Bay Bank", ja: "ルーティベイ銀行", kind: "bank", note: "金の延べ棒、貸金庫、ドリルで開ける金庫室の扉。ドリルは設置後およそ60秒、その間は警官に外されないよう守る" },
      { name: "Gas Station", ja: "ガソリンスタンド", kind: "gas", note: "警官のお気に入りの場所。右側の部屋はレジェンダリーの部屋鍵が必要" },
      { name: "Jewelry Store East", ja: "宝石店（東）", kind: "jewelry" },
      { name: "Gun Shop East", ja: "銃砲店（東）", kind: "gun" },
      { name: "Equipment Store East", ja: "装備店（東）", kind: "equip" },
      { name: "Pharmacy", ja: "薬局", kind: "pharmacy" },
      { name: "Electronics Store", ja: "家電店", kind: "tech" },
      { name: "Convenience Store ×2", ja: "コンビニ（2軒）", kind: "shop" },
      { name: "Rusty Burgers Café", ja: "ラスティバーガー", kind: "cafe" },
    ],
  },
];

export const CITY_TIPS = [
  "盗品は「$」マークのバン（Fence）か Sales Center で売る。各地区のハブでは高く売れることも",
  "売ったお金はすぐカウンターから取る。置きっぱなしだと盗まれたり没収されたりする",
  "マスクを外しても犯罪者扱いは消えない。消すには Looty Bay の外に出る",
  "Lenny's Motel は Looty Bay の中ではなく、街の外の幹線道路沿いの砂漠にある。ワールドマップの下にショートカットボタンがある",
];
