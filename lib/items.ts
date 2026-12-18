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

export type ItemRow = {
  name: string;
  cat: Category;
  rarity: Rarity;
  sell: number;
  note?: string;
  desc?: string; // どんな物か（このサイトの言葉で）
  size?: [number, number]; // バッグでの大きさ（横×縦マス）
  stack?: number; // 1マスに重ねられる数
  where?: string; // 見つかる場所
};

export const ITEMS: ItemRow[] = [
  { name: "BIG EGG #53", cat: "宝飾品", rarity: "exotic", sell: 550000, note: "超高額。見つけたら最優先で持ち帰る", size: [2, 2], where: "美術館（Parkside）", desc: "宝石で飾られた卵の置物。2×2と大きいが、1つで最高額" },
  { name: "WISH Ring", cat: "宝飾品", rarity: "exotic", sell: 320616, note: "1マスで超高額。宝石の陳列から出る", size: [1, 1], desc: "1マスに収まる指輪で、1マスあたりの価値はゲーム内トップクラス" },
  { name: "Golden Disc", cat: "コレクション", rarity: "exotic", sell: 318180, note: "美術品・骨董のスポットから出る", size: [2, 1], desc: "額に入った金のレコード" },
  { name: "Harley Wanger Card", cat: "コレクション", rarity: "exotic", sell: 217320, size: [1, 1], desc: "選手カード。1マスで20万ドル超え" },
  { name: "MSR PRO Laptop", cat: "電子機器", rarity: "exotic", sell: 204256, note: "電子機器のスポットから出る", size: [2, 1], where: "家電店などの電子機器スポット", desc: "高性能ノートPC" },
  { name: "Diamond in Case", cat: "宝飾品", rarity: "exotic", sell: 200000, size: [1, 1], desc: "ケース入りのダイヤモンド" },
  { name: "Shade Collectible Knife", cat: "コレクション", rarity: "exotic", sell: 199784, size: [2, 1], desc: "コレクション用ナイフの最上位" },
  { name: "POLEX Watch", cat: "宝飾品", rarity: "legendary", sell: 32842, size: [1, 1], where: "グランドホテル", desc: "高級腕時計" },
  { name: "Collectible Multitool", cat: "ギア", rarity: "legendary", sell: 30400, size: [1, 1], where: "装備店（西・東）", desc: "コレクション用のマルチツール" },
  { name: "PENARAI Necklace", cat: "宝飾品", rarity: "legendary", sell: 30134, size: [1, 1], where: "グランドホテル", desc: "高級ネックレス" },
  { name: "Nightfall Collectible Knife", cat: "コレクション", rarity: "legendary", sell: 27784, size: [2, 1], desc: "コレクション用ナイフ（レジェンダリー）" },
  { name: "OMEGA Headphones", cat: "電子機器", rarity: "epic", sell: 6264, size: [2, 1], stack: 3, desc: "ヘッドホン" },
  { name: "NURDAN Watch", cat: "宝飾品", rarity: "epic", sell: 5688, size: [1, 1], stack: 3, where: "宝石店（西・東）", desc: "腕時計" },
  { name: "Cyber Collectible Knife", cat: "コレクション", rarity: "epic", sell: 5248, size: [2, 1], stack: 3, desc: "コレクション用ナイフ（エピック）" },
  { name: "REFIER Necklace", cat: "宝飾品", rarity: "epic", sell: 5180, size: [1, 1], stack: 3, desc: "ネックレス" },
  { name: "Streamline Collectible Knife", cat: "コレクション", rarity: "epic", sell: 5008, size: [2, 1], stack: 3, desc: "コレクション用ナイフ（エピック）" },
  { name: "Imperial Collectible Knife", cat: "コレクション", rarity: "uncommon", sell: 504, size: [2, 1], stack: 10, desc: "安いコレクション用ナイフ。セット集め用" },
  { name: "ISE S770 Camera", cat: "電子機器", rarity: "uncommon", sell: 210, size: [1, 1], stack: 10, desc: "デジタルカメラ" },
  { name: "EOS 900 Camera", cat: "電子機器", rarity: "uncommon", sell: 156, size: [1, 1], stack: 10, desc: "デジタルカメラ" },
  { name: "Goodhouse Toaster", cat: "雑貨", rarity: "common", sell: 198, size: [2, 2], stack: 3, desc: "トースター。大きいわりに安い" },
  { name: "Costume Jewelry", cat: "宝飾品", rarity: "common", sell: 150, size: [1, 1], stack: 50, where: "グランドホテル、宝石店（西）など", desc: "安いアクセサリー。50個まで重ねられる" },
  { name: "Electronics", cat: "電子機器", rarity: "common", sell: 50, size: [1, 1], stack: 50, where: "家電店（サニービーチ・ダウンタウン）", desc: "安い電子部品。50個まで重ねられる" },
  { name: "Medications", cat: "医療品", rarity: "common", sell: 50, size: [1, 1], stack: 50, where: "薬局（サニービーチ・ダウンタウン）", desc: "薬。50個まで重ねられる" },
  { name: "Action Camera Lv3（満タン）", cat: "特殊", rarity: "legendary", sell: 200000, note: "持ち歩いて犯罪をすると映像がたまり、満タンで高く売れる。くわしくは特殊アイテムのページ", size: [2, 1] },
  { name: "Action Camera Lv3（途中）", cat: "特殊", rarity: "legendary", sell: 5000 },
  { name: "Action Camera Lv2（満タン）", cat: "特殊", rarity: "epic", sell: 100000 },
  { name: "Action Camera Lv2（途中）", cat: "特殊", rarity: "epic", sell: 3000 },
  { name: "Action Camera Lv1（満タン）", cat: "特殊", rarity: "uncommon", sell: 50000 },
  { name: "Action Camera Lv1（途中）", cat: "特殊", rarity: "uncommon", sell: 1500 },
  { name: "Beat Head Headphones", cat: "電子機器", rarity: "legendary", sell: 34716, size: [2, 1], desc: "高級ヘッドホン" },
  { name: "AMINA Earrings", cat: "宝飾品", rarity: "legendary", sell: 33840, size: [1, 1], where: "グランドホテル、宝石店（西）など", desc: "宝石のイヤリング。1マスで3万ドル超え" },
  { name: "Amber Shift Bottle", cat: "酒・タバコ", rarity: "legendary", sell: 27140, size: [1, 2], desc: "高級酒のボトル" },
  { name: "Amethyst in Case", cat: "宝飾品", rarity: "legendary", sell: 18800, size: [1, 1], desc: "ケース入りのアメジスト" },
  { name: "Blood Pressure Monitor", cat: "医療品", rarity: "epic", sell: 5176, size: [2, 1], stack: 3, where: "薬局（サニービーチ・ダウンタウン）", desc: "血圧計" },
  { name: "Car Compressor", cat: "車パーツ", rarity: "epic", sell: 4960, size: [2, 1], stack: 3, desc: "車用のコンプレッサー" },
  { name: "Car Stereo", cat: "車パーツ", rarity: "epic", sell: 4080, size: [2, 1], stack: 3, desc: "カーステレオ" },
  { name: "Ballistics Computer", cat: "ギア", rarity: "epic", sell: 3970, size: [1, 1], stack: 3, desc: "射撃用の計算機" },
  { name: "Ballistic Chronograph", cat: "ギア", rarity: "epic", sell: 3566, size: [1, 1], stack: 3, desc: "弾速を測る機器" },
  { name: "Bradley Sanderson Card", cat: "コレクション", rarity: "epic", sell: 3376, size: [1, 1], stack: 3, where: "貴族の邸宅・高級コテージ（Loraine Hills）など", desc: "選手カード" },
  { name: "Bad Habit Deck", cat: "コレクション", rarity: "epic", sell: 3156, size: [1, 1], stack: 3, desc: "トランプ" },
  { name: "Car Perfume", cat: "車パーツ", rarity: "epic", sell: 2560, size: [1, 1], stack: 3, desc: "車用の芳香剤" },
  { name: "Aeron Collectible Knife", cat: "コレクション", rarity: "uncommon", sell: 590, size: [2, 1], stack: 10, desc: "安いコレクション用ナイフ" },
  { name: "Binoculars", cat: "ギア", rarity: "uncommon", sell: 470, size: [1, 1], stack: 10, where: "装備店（西・東）", desc: "双眼鏡" },
  { name: "ALON GIA Necklace", cat: "宝飾品", rarity: "uncommon", sell: 422, size: [1, 1], stack: 10, desc: "真珠のネックレス" },
  { name: "AURORA MODE Magazine", cat: "コレクション", rarity: "uncommon", sell: 410, size: [2, 1], stack: 10, desc: "雑誌" },
  { name: "AIR-P Laptop", cat: "電子機器", rarity: "uncommon", sell: 380, size: [2, 1], stack: 10, desc: "ノートPC" },
  { name: "Camping Stove", cat: "ギア", rarity: "uncommon", sell: 348, size: [1, 2], stack: 10, desc: "キャンプ用コンロ" },
  { name: "AMINA Ring", cat: "宝飾品", rarity: "uncommon", sell: 344, size: [1, 1], stack: 10, desc: "指輪" },
  { name: "Basic Gunpowder Kit", cat: "ギア", rarity: "uncommon", sell: 330, size: [1, 1], stack: 10, desc: "火薬のキット" },
  { name: "Car Headlight", cat: "車パーツ", rarity: "uncommon", sell: 330, size: [2, 1], stack: 10, desc: "車のヘッドライト" },
  { name: "Black Pirate Bottle", cat: "酒・タバコ", rarity: "uncommon", sell: 306, size: [1, 2], stack: 10, where: "コンビニ（サニービーチ）、オーシャンブリーズ・カフェなど", desc: "酒のボトル" },
  { name: "Affordable Dashcam", cat: "車パーツ", rarity: "uncommon", sell: 280, size: [1, 1], stack: 10, desc: "安いドライブレコーダー" },
  { name: "ALON GIA Ring", cat: "宝飾品", rarity: "uncommon", sell: 258, size: [1, 1], stack: 10, desc: "指輪" },
  { name: "Ace's Dominion Deck", cat: "コレクション", rarity: "uncommon", sell: 236, size: [1, 1], stack: 10, where: "シーズンズホテル・リーフホテル（サニービーチ）", desc: "トランプ" },
  { name: "AIRHEADS Headphones", cat: "電子機器", rarity: "uncommon", sell: 230, size: [1, 1], stack: 10, where: "家電店（サニービーチ・ダウンタウン）", desc: "イヤホン" },
  { name: "Burex Condoms", cat: "雑貨", rarity: "uncommon", sell: 230, size: [1, 1], stack: 10, desc: "日用品" },
  { name: "Air Freshener", cat: "車パーツ", rarity: "uncommon", sell: 180, size: [1, 1], stack: 10, desc: "車用の芳香剤" },
  { name: "Broken Toaster", cat: "雑貨", rarity: "common", sell: 120, size: [2, 2], desc: "壊れたトースター。場所を取るだけなので基本は捨ててよい" },
  { name: "Broken Laptop", cat: "雑貨", rarity: "common", sell: 84, size: [2, 1], desc: "壊れたノートPC。安いので空きがあるときだけ" },
  { name: "Alcohol", cat: "酒・タバコ", rarity: "common", sell: 50, size: [1, 1], stack: 50, where: "コンビニ（サニービーチ・ダウンタウン）など", desc: "酒。50個まで重ねられる" },
  { name: "Car Parts", cat: "車パーツ", rarity: "common", sell: 50, size: [1, 1], stack: 50, where: "ガソリンスタンド（ダウンタウン）、貴族の邸宅など", desc: "車の部品。50個まで重ねられる" },
  { name: "Broken Camera", cat: "雑貨", rarity: "common", sell: 48, size: [1, 1], stack: 5, desc: "壊れたカメラ" },
  { name: "Portable EW System", cat: "ギア", rarity: "exotic", sell: 204260, size: [2, 2], desc: "持ち運べる電子戦（妨害）装置。2×2と大きいが20万ドル超え" },
  { name: "King's Reserve Bottle", cat: "酒・タバコ", rarity: "exotic", sell: 200000, size: [1, 2], desc: "最高級の酒のボトル。酒の中では一番高い" },
  { name: "Microscope", cat: "医療品", rarity: "exotic", sell: 194620, size: [1, 2], desc: "顕微鏡。医療品の中では飛び抜けて高い" },
  { name: "Plush Car Charm", cat: "車パーツ", rarity: "exotic", sell: 192160, size: [1, 1], desc: "車に下げるぬいぐるみの飾り。1マスで20万ドル近い" },
  { name: "PRIDE Ring", cat: "宝飾品", rarity: "legendary", sell: 34876, size: [1, 1], where: "グランドホテル", desc: "高級な指輪" },
  { name: "SkyDragon Lighter", cat: "雑貨", rarity: "legendary", sell: 20820, size: [1, 1], desc: "ライターの最上位" },
  { name: "MAFFI Ring", cat: "宝飾品", rarity: "epic", sell: 5078, size: [1, 1], stack: 3, where: "宝石店（西・東）", desc: "指輪" },
  { name: "GUDDI Ring", cat: "宝飾品", rarity: "epic", sell: 4828, size: [1, 1], stack: 3, desc: "指輪" },
  { name: "Clipper Lighter", cat: "雑貨", rarity: "epic", sell: 3176, size: [1, 1], stack: 3, desc: "ライター" },
  { name: "RedOlive Lighter", cat: "雑貨", rarity: "epic", sell: 2976, size: [1, 1], stack: 3, where: "シーズンズホテル・リーフホテル（サニービーチ）", desc: "ライター" },
  { name: "SUGI Ring", cat: "宝飾品", rarity: "uncommon", sell: 398, size: [1, 1], stack: 10, desc: "安い指輪" },
  { name: "Snap-Snap Lighter", cat: "雑貨", rarity: "uncommon", sell: 236, size: [1, 1], stack: 10, desc: "安いライター" },
  { name: "Lerrou Lighter", cat: "雑貨", rarity: "uncommon", sell: 200, size: [1, 1], stack: 10, desc: "安いライター" },
  { name: "Exotic Tool", cat: "雑貨", rarity: "legendary", sell: 39976, size: [2, 1], desc: "特別な工具。雑貨の中では最高クラスの値段" },
  { name: "CollectiToy x TA", cat: "コレクション", rarity: "legendary", sell: 33896, size: [1, 2], desc: "コラボ版のフィギュア。シリーズの中で一番高い" },
  { name: "Dental Loupes", cat: "医療品", rarity: "legendary", sell: 30620, size: [2, 1], desc: "歯科医が使う拡大鏡" },
  { name: "Cosmetic Ampule", cat: "医療品", rarity: "legendary", sell: 25216, size: [1, 1], where: "薬局（サニービーチ・ダウンタウン）", desc: "美容液のアンプル。1マスで2万5千ドル" },
  { name: "Drone Controller", cat: "ギア", rarity: "legendary", sell: 24890, size: [1, 1], where: "銃砲店（西・東）", desc: "ドローンの操作用コントローラー" },
  { name: "Eason McKinley Card", cat: "コレクション", rarity: "legendary", sell: 22556, size: [1, 1], desc: "選手カード（レジェンダリー）" },
  { name: "DUCHEE Perfume", cat: "雑貨", rarity: "legendary", sell: 20226, size: [1, 1], desc: "高級な香水" },
  { name: "Emerald in Case", cat: "宝飾品", rarity: "legendary", sell: 18000, size: [1, 1], desc: "ケース入りのエメラルド" },
  { name: "DS MAX Headphones", cat: "電子機器", rarity: "epic", sell: 6916, size: [2, 1], stack: 3, desc: "ヘッドホン（エピック）" },
  { name: "CHIPARDI Earrings", cat: "宝飾品", rarity: "epic", sell: 6200, size: [1, 1], stack: 3, desc: "イヤリング" },
  { name: "Chronograph", cat: "ギア", rarity: "epic", sell: 5290, size: [1, 2], stack: 3, desc: "時間を計る機器" },
  { name: "Eclipse Bottle", cat: "酒・タバコ", rarity: "epic", sell: 5116, size: [1, 2], stack: 3, desc: "酒のボトル（エピック）" },
  { name: "DIGITAL SOUL Comic Book", cat: "コレクション", rarity: "epic", sell: 5106, size: [2, 1], stack: 3, where: "貴族の邸宅・高級コテージ（Loraine Hills）など", desc: "漫画本" },
  { name: "CollectiToy #3 Figure", cat: "コレクション", rarity: "epic", sell: 4986, size: [1, 2], stack: 3, desc: "シリーズもののフィギュア（3番）" },
  { name: "Deity Statue", cat: "コレクション", rarity: "epic", sell: 4300, size: [1, 2], stack: 3, where: "美術館（Parkside）", desc: "神様の像" },
  { name: "CollectiToy #4 Figure", cat: "コレクション", rarity: "epic", sell: 4196, size: [1, 2], stack: 3, desc: "シリーズもののフィギュア（4番）" },
  { name: "Dashcam", cat: "車パーツ", rarity: "epic", sell: 3520, size: [1, 1], stack: 3, desc: "ドライブレコーダー（エピック）" },
  { name: "CIRCUM 360 Camera", cat: "電子機器", rarity: "epic", sell: 2496, size: [1, 1], stack: 3, desc: "全方位を撮れるカメラ" },
  { name: "Cheap Car Stereo", cat: "車パーツ", rarity: "uncommon", sell: 440, size: [2, 1], stack: 10, where: "ガソリンスタンド（ダウンタウン）", desc: "安いカーステレオ" },
  { name: "Premium Car Compressor", cat: "車パーツ", rarity: "legendary", sell: 29760, size: [2, 1], where: "ガソリンスタンド", desc: "高級な車用コンプレッサー。ユニークのコレクション「偵察」の材料" },
  { name: "Tuver Phone", cat: "電子機器", rarity: "legendary", sell: 21390, size: [1, 1], where: "電子機器のスポット", desc: "金属ボディの高級スマホ。ユニークのコレクション「偵察」の材料" },
  { name: "Royal Motors Emblem", cat: "車パーツ", rarity: "legendary", sell: 17076, size: [1, 1], desc: "高級車のエンブレム。ユニークのコレクション「エンブレム」の材料" },
  { name: "Steering Wheel", cat: "車パーツ", rarity: "epic", sell: 5360, size: [1, 2], stack: 3, where: "ガソリンスタンド", desc: "車から外したハンドル。スペシャルのコレクション「運転席」の材料" },
  { name: "Reinforced Carabiner", cat: "ギア", rarity: "epic", sell: 4380, size: [1, 1], stack: 3, desc: "頑丈なカラビナ。スペシャルのコレクション「サイバーナイフ」の材料" },
  { name: "P-Verse Smartphone", cat: "電子機器", rarity: "epic", sell: 3486, size: [1, 1], stack: 3, where: "電子機器のスポット", desc: "電池持ちのいいスマホ" },
  { name: "Professional Gun Cleaning Kit", cat: "ギア", rarity: "epic", sell: 2950, size: [2, 1], stack: 3, where: "銃砲店（西・東）", desc: "道具がそろった銃の手入れセット。スペシャルのコレクション「銃のプロ」の材料" },
  { name: "Field Ration", cat: "ギア", rarity: "uncommon", sell: 716, size: [2, 1], stack: 10, desc: "長持ちする携帯食。ベーシックのコレクション「アウトドア」の材料" },
  { name: "Spark Plugs", cat: "車パーツ", rarity: "uncommon", sell: 280, size: [1, 1], stack: 10, desc: "点火プラグ。ベーシックのコレクション「車パーツ」の材料" },
  { name: "Carabiner Set", cat: "ギア", rarity: "common", sell: 50, size: [1, 1], stack: 50, desc: "安いカラビナのセット。50個まで重ねられ、コレクションで10個ずつ使う" },
  { name: "Krystal Authority Bottle", cat: "酒・タバコ", rarity: "legendary", sell: 23960, size: [1, 2], desc: "高級酒のボトル。ユニークのコレクション「成金」の材料" },
  { name: "Old Pocket Bottle", cat: "酒・タバコ", rarity: "epic", sell: 4760, size: [1, 2], stack: 3, desc: "持ち歩き用の小さな酒瓶。スペシャルのコレクション「ポケットの酒」で複数使う" },
  { name: "Laser Rangefinder", cat: "ギア", rarity: "uncommon", sell: 430, size: [1, 1], stack: 10, desc: "距離を測るレーザー機器。ベーシックのコレクション「アウトドア」の材料" },
  { name: "Steel Carabiner", cat: "ギア", rarity: "uncommon", sell: 410, size: [1, 1], stack: 10, desc: "鉄製のカラビナ。追加のコレクション「キャンプ」の材料" },
  { name: "MAFFI Earrings", cat: "宝飾品", rarity: "uncommon", sell: 398, size: [1, 1], stack: 10, desc: "安めのイヤリング。追加のコレクション「宝飾品」の材料" },
  { name: "Gun Cleaning Kit", cat: "ギア", rarity: "uncommon", sell: 370, size: [2, 1], stack: 10, desc: "基本的な銃の手入れ道具。ベーシックのコレクション「銃の手入れ」の材料" },
  { name: "Gun Grease", cat: "ギア", rarity: "uncommon", sell: 370, size: [1, 1], stack: 10, desc: "銃用のグリス。ベーシックのコレクション「銃の手入れ」の材料" },
  { name: "PEGIUET Watch", cat: "宝飾品", rarity: "uncommon", sell: 352, size: [1, 1], stack: 10, desc: "手ごろな腕時計。ベーシックのコレクション「アクセサリー」の材料" },
  { name: "Severka Bottle", cat: "酒・タバコ", rarity: "uncommon", sell: 344, size: [1, 2], stack: 10, desc: "酒のボトル。ベーシックのコレクション「お酒」の材料" },
  { name: "Diamond Breeze Bottle", cat: "酒・タバコ", rarity: "uncommon", sell: 330, size: [1, 2], stack: 10, where: "コンビニ（サニービーチ）、オーシャンブリーズ・カフェなど", desc: "酒のボトル。追加のコレクション「高いお酒」の材料" },
  { name: "Omega Bottle", cat: "酒・タバコ", rarity: "uncommon", sell: 316, size: [1, 2], stack: 10, desc: "酒のボトル。追加のコレクション「高いお酒」の材料" },
  { name: "Fine Wine Bottle", cat: "酒・タバコ", rarity: "uncommon", sell: 312, size: [1, 2], stack: 10, desc: "ワインのボトル。追加のコレクション「高いお酒」の材料" },
  { name: "CHIPARDI Necklace", cat: "宝飾品", rarity: "uncommon", sell: 306, size: [1, 1], stack: 10, desc: "安めのネックレス。ベーシックのコレクション「アクセサリー」の材料" },
  { name: "Vial With Supplements", cat: "医療品", rarity: "uncommon", sell: 250, size: [1, 1], stack: 10, desc: "サプリ入りの小瓶。ベーシックのコレクション「医療」の材料" },
  { name: "Thermometer", cat: "医療品", rarity: "uncommon", sell: 246, size: [1, 1], stack: 10, desc: "体温計。追加のコレクション「薬と診察」の材料" },
  { name: "Ophthalmoscope", cat: "医療品", rarity: "uncommon", sell: 206, size: [1, 1], stack: 10, desc: "目を診る医療器具。ベーシックのコレクション「医療」の材料" },
  { name: "Vial With Vaccine", cat: "医療品", rarity: "uncommon", sell: 170, size: [1, 1], stack: 10, desc: "ワクチン入りの小瓶。ベーシックのコレクション「医療」の材料" },
  { name: "Hanging Dice", cat: "車パーツ", rarity: "uncommon", sell: 160, size: [1, 1], stack: 10, desc: "車内に吊るすサイコロの飾り。追加のコレクション「カー用品」の材料" },
  { name: "G-FLOW Smartphone", cat: "電子機器", rarity: "uncommon", sell: 156, size: [1, 1], stack: 10, desc: "安いスマホ。ベーシックのコレクション「電子機器」の材料" },
  { name: "Weapon Parts", cat: "ギア", rarity: "common", sell: 50, size: [1, 1], stack: 50, where: "銃砲店（西・東）など", desc: "銃の部品。50個まで重ねられ、コレクションで10個ずつ使う" },
  { name: "High-precision Stove", cat: "ギア", rarity: "legendary", sell: 32904, size: [1, 2], desc: "高性能な携帯コンロ。ユニークのコレクション「精密な道具」の材料" },
  { name: "OPALINE Magazine", cat: "コレクション", rarity: "legendary", sell: 32226, size: [2, 1], where: "貴族の邸宅・高級コテージ（Loraine Hills）など", desc: "高級ファッション誌。ユニークのコレクション「美容」の材料" },
  { name: "MASK Comic Book", cat: "コレクション", rarity: "legendary", sell: 30180, size: [2, 1], desc: "人気のコミック。ユニークのコレクション「エンブレム」の材料" },
  { name: "PD STATION Laptop", cat: "電子機器", rarity: "legendary", sell: 29556, size: [2, 1], where: "家電店（サニービーチ・ダウンタウン）", desc: "警察仕様のノートPC。ユニークのコレクション「警察署の机」の材料" },
  { name: "Modern Tactical Binoculars", cat: "ギア", rarity: "legendary", sell: 26510, size: [1, 1], desc: "最新の戦術用双眼鏡。ユニークのコレクション「偵察」の材料" },
  { name: "Synthetic Gun Grease", cat: "ギア", rarity: "legendary", sell: 26444, size: [1, 1], desc: "高級な合成の銃用グリス。ユニークのコレクション「職人」の材料" },
  { name: "Tactical Carabiner", cat: "ギア", rarity: "legendary", sell: 23200, size: [1, 1], desc: "戦術用のカラビナ。ユニークのコレクション「ドローン」の材料" },
  { name: "Playgirl Condoms", cat: "雑貨", rarity: "legendary", sell: 22960, size: [1, 1], desc: "高く売れる雑貨。ユニークのコレクション「成金」の材料" },
  { name: "Joker's Choice Deck", cat: "コレクション", rarity: "legendary", sell: 22556, size: [1, 1], desc: "トランプのデッキ（レジェンダリー）。ユニークのコレクション「精密な道具」の材料" },
  { name: "Pit Bull Bobblehead", cat: "コレクション", rarity: "legendary", sell: 20160, size: [1, 1], desc: "首振り人形。ユニークのコレクション「警察署の机」の材料" },
  { name: "Refined Gunpowder Kit", cat: "ギア", rarity: "legendary", sell: 20000, size: [1, 1], desc: "上質な火薬のキット。ユニークのコレクション「精密な道具」の材料" },
  { name: "HUBRID Laptop", cat: "電子機器", rarity: "epic", sell: 6436, size: [2, 1], stack: 3, desc: "ノートPC（エピック）。スペシャルのコレクション「運転席」の材料" },
  { name: "ZTX Console", cat: "電子機器", rarity: "epic", sell: 5980, size: [1, 2], stack: 3, desc: "据え置きゲーム機。スペシャルのコレクション「ゲーマー」の材料" },
  { name: "Old Huba Cigars", cat: "酒・タバコ", rarity: "epic", sell: 5670, size: [2, 1], stack: 3, desc: "葉巻の箱。スペシャルのコレクション「趣味の品」の材料" },
  { name: "PENARAI Watch", cat: "宝飾品", rarity: "epic", sell: 5232, size: [1, 1], stack: 3, desc: "腕時計（エピック）。スペシャルのコレクション「夜会の装い」の材料" },
  { name: "Glucometer", cat: "医療品", rarity: "epic", sell: 3816, size: [1, 1], stack: 3, desc: "血糖値を測る機器。スペシャルのコレクション「像と検査」の材料" },
  { name: "Standard Gunpowder Kit", cat: "ギア", rarity: "epic", sell: 3600, size: [1, 1], stack: 3, desc: "火薬のキット（エピック）。スペシャルのコレクション「サイバーナイフ」の材料" },
  { name: "Professional Gun Grease", cat: "ギア", rarity: "epic", sell: 3588, size: [1, 1], stack: 3, desc: "プロ向けの銃用グリス。スペシャルのコレクション「銃のプロ」の材料" },
  { name: "LACROCAS Perfume", cat: "雑貨", rarity: "epic", sell: 3316, size: [1, 1], stack: 3, desc: "香水（エピック）。スペシャルのコレクション「夜の読書」の材料" },
  { name: "Vial With Liquid", cat: "医療品", rarity: "epic", sell: 3290, size: [1, 1], stack: 3, desc: "液体の入った小瓶。スペシャルのコレクション「像と検査」の材料" },
  { name: "Premium Dashcam", cat: "車パーツ", rarity: "legendary", sell: 21280, size: [1, 1], desc: "高級ドライブレコーダー。ユニークのコレクション「コラボ」の材料" },
  { name: "Zipit Condoms", cat: "雑貨", rarity: "epic", sell: 2860, size: [1, 1], stack: 3, where: "薬局（サニービーチ・ダウンタウン）", desc: "高めの日用品。スペシャルのコレクション「夜の読書」の材料" },
  { name: "Mystic Card Chronicles Deck", cat: "コレクション", rarity: "epic", sell: 2670, size: [1, 1], stack: 3, where: "ストリップクラブ（サニービーチ）", desc: "カードゲームのデッキ。スペシャルのコレクション「趣味の品」の材料" },
  { name: "Premium Multitool", cat: "ギア", rarity: "epic", sell: 2640, size: [1, 1], stack: 3, desc: "上等なマルチツール。スペシャルのコレクション「ポケットの酒」の材料" },
  { name: "Key-Ten-Do Console", cat: "電子機器", rarity: "uncommon", sell: 470, size: [2, 1], stack: 10, desc: "ゲーム機。追加のコレクション「ゲームと音」の材料" },
  { name: "SUGI Earrings", cat: "宝飾品", rarity: "uncommon", sell: 390, size: [1, 1], stack: 10, desc: "安めのイヤリング。ベーシックのコレクション「アクセサリー」の材料" },
  { name: "PARDIN Watch", cat: "宝飾品", rarity: "uncommon", sell: 366, size: [1, 1], stack: 10, desc: "安めの腕時計" },
  { name: "HELGRIM Comic Book", cat: "コレクション", rarity: "uncommon", sell: 350, size: [2, 1], stack: 10, desc: "漫画本（アンコモン）" },
  { name: "MS MIC Headphones", cat: "電子機器", rarity: "uncommon", sell: 346, size: [2, 1], stack: 10, desc: "ヘッドホン。追加のコレクション「ゲームと音」の材料" },
  { name: "GUDDI Necklace", cat: "宝飾品", rarity: "uncommon", sell: 342, size: [1, 1], stack: 10, where: "宝石店（西・東）", desc: "安めのネックレス" },
  { name: "Happy Forester Bottle", cat: "酒・タバコ", rarity: "uncommon", sell: 290, size: [1, 2], stack: 10, desc: "安い酒。ベーシックのコレクション「お酒」の材料" },
  { name: "GUDDI Earrings", cat: "宝飾品", rarity: "uncommon", sell: 276, size: [1, 1], stack: 10, desc: "安めのイヤリング" },
  { name: "X-STATION Console", cat: "電子機器", rarity: "uncommon", sell: 260, size: [1, 2], stack: 10, desc: "ゲーム機（安め）" },
  { name: "Vial With Illegal Drug", cat: "医療品", rarity: "uncommon", sell: 254, size: [1, 1], stack: 10, desc: "違法な薬の入った小瓶" },
  { name: "Context Condoms", cat: "雑貨", rarity: "uncommon", sell: 200, size: [1, 1], stack: 10, desc: "日用品" },
  { name: "D-MAX Smartphone", cat: "電子機器", rarity: "uncommon", sell: 190, size: [1, 1], stack: 10, desc: "安いスマホ。追加のコレクション「ゲームと音」の材料" },
  { name: "Poker Powerplay Deck", cat: "コレクション", rarity: "uncommon", sell: 170, size: [1, 1], stack: 10, desc: "トランプ（安いほう）" },
  { name: "DW-04", cat: "車パーツ", rarity: "uncommon", sell: 246, size: [1, 1], stack: 10, desc: "車の交換部品。ベーシックのコレクション「車パーツ」の材料" },
  { name: "Racer Keychain", cat: "車パーツ", rarity: "epic", sell: 2200, size: [1, 1], stack: 3, desc: "車好き向けのキーホルダー。スペシャルのコレクション「像とドライブ」の材料" },
  { name: "Premium Car Stereo", cat: "車パーツ", rarity: "legendary", sell: 25680, size: [2, 1], desc: "高級なカーステレオ。普通のカーステレオの6倍以上の値段" },
  { name: "Ruby in Case", cat: "宝飾品", rarity: "legendary", sell: 20000, size: [1, 1], desc: "ケース入りのルビー" },
  { name: "Stone Maiden Statue", cat: "コレクション", rarity: "legendary", sell: 27420, size: [1, 2], desc: "石でできた女性の像。縦2マスで2万7千ドル超え" },
  { name: "RG 7700 Graphics Card", cat: "電子機器", rarity: "epic", sell: 7110, size: [2, 1], stack: 3, desc: "PC用のグラフィックボード（エピック）" },
  { name: "SUS VILO Laptop", cat: "電子機器", rarity: "epic", sell: 6896, size: [2, 1], stack: 3, desc: "ノートPC（エピック）" },
  { name: "Rosefield Bottle", cat: "酒・タバコ", rarity: "epic", sell: 5360, size: [1, 2], stack: 3, desc: "酒のボトル（エピック）" },
  { name: "Powerful Flashlight", cat: "ギア", rarity: "epic", sell: 4016, size: [2, 1], stack: 3, desc: "明るい大型の懐中電灯" },
  { name: "SuperDryer Hairdryer", cat: "雑貨", rarity: "epic", sell: 3700, size: [2, 1], stack: 3, desc: "ヘアドライヤー" },
  { name: "CollectiToy #1 Figure", cat: "コレクション", rarity: "uncommon", sell: 370, size: [1, 2], stack: 10, desc: "シリーズもののフィギュア（1番）。3番・4番より安い" },
  { name: "CollectiToy #2 Figure", cat: "コレクション", rarity: "uncommon", sell: 370, size: [1, 2], stack: 10, desc: "シリーズもののフィギュア（2番）" },
  { name: "Copper Pitcher", cat: "コレクション", rarity: "uncommon", sell: 320, size: [1, 2], stack: 10, desc: "銅の水差し。骨董品" },
  { name: "CONSTERAN Watch", cat: "宝飾品", rarity: "uncommon", sell: 276, size: [1, 1], stack: 10, desc: "安めの腕時計" },
  { name: "Damon Strickland Card", cat: "コレクション", rarity: "uncommon", sell: 210, size: [1, 1], stack: 10, desc: "選手カード（安いほう）" },
  { name: "Cheap Antiques", cat: "コレクション", rarity: "common", sell: 50, size: [1, 1], stack: 50, desc: "安い骨董品。50個まで重ねられる" },
  { name: "Mature Bush（成熟・レジェンダリー）", cat: "栽培", rarity: "legendary", sell: 60000, note: "Smugglerに株ごと納品。農場から無くなる" },
  { name: "Mature Bush（成熟・エピック）", cat: "栽培", rarity: "epic", sell: 45000 },
  { name: "Mature Bush（成熟・アンコモン）", cat: "栽培", rarity: "uncommon", sell: 30000 },
  { name: "Growing Bush（未熟・レジェンダリー）", cat: "栽培", rarity: "legendary", sell: 40000 },
  { name: "Growing Bush（未熟・エピック）", cat: "栽培", rarity: "epic", sell: 30000 },
  { name: "Growing Bush（未熟・アンコモン）", cat: "栽培", rarity: "uncommon", sell: 20000 },
  { name: "Harvest Bag（レジェンダリー）", cat: "栽培", rarity: "legendary", sell: 8000, note: "Fenceに売る。1株から2〜4袋", size: [1, 1], stack: 10, where: "自分の Grow Table", desc: "収穫袋。10個まで重ねられる" },
  { name: "Harvest Bag（エピック）", cat: "栽培", rarity: "epic", sell: 6000, size: [1, 1], stack: 10, where: "自分の Grow Table", desc: "収穫袋。10個まで重ねられる" },
  { name: "Harvest Bag（アンコモン）", cat: "栽培", rarity: "uncommon", sell: 4000, size: [1, 1], stack: 10, where: "自分の Grow Table", desc: "収穫袋。10個まで重ねられる" },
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

// 1マスあたりの値段（1個のとき）
export function perSlot(i: ItemRow) {
  if (!i.size) return null;
  return Math.round(i.sell / (i.size[0] * i.size[1]));
}
