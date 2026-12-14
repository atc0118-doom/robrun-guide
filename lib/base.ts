// 家・拠点のデータ（コミュニティ調べ）。アップデートで変わったらここを直す。

export type House = {
  name: string;
  ja: string;
  tier: 1 | 2 | 3;
  research: number | null;
  buy: number;
  sell: number;
  defense: number;
  fuseSlots: number;
  maxDefense: number;
  dirtyLimit: number;
  boostSlots: number | null;
  note?: string;
};

export const HOUSES: House[] = [
  { name: "Trailer", ja: "トレーラー", tier: 1, research: 0, buy: 10000, sell: 4000, defense: 5, fuseSlots: 9, maxDefense: 50, dirtyLimit: 5000000, boostSlots: 1, note: "最初の区画に付いてくる家" },
  { name: "Small House", ja: "スモールハウス", tier: 2, research: 200000, buy: 600000, sell: 240000, defense: 15, fuseSlots: 27, maxDefense: 150, dirtyLimit: 50000000, boostSlots: 3, note: "区域レベル II の区画が必要。防御はトレーラーの3倍、汚れたお金の上限は10倍" },
  { name: "Mansion", ja: "マンション（邸宅）", tier: 3, research: null, buy: 1500000, sell: 600000, defense: 30, fuseSlots: 42, maxDefense: 240, dirtyLimit: 100000000, boostSlots: null, note: "ゲームのデータにはあるが、今はまだ研究も購入もできない" },
];

export const HOUSE_STAT_HELP = [
  { label: "防御", text: "襲撃されたときに、相手がデコーダーで削る必要がある量。高いほど破られにくい" },
  { label: "ヒューズ枠", text: "セキュリティにヒューズを差せる数。差すほど防御が上がる" },
  { label: "汚れたお金の上限", text: "家に置いておける、まだ洗浄していない現金の上限" },
  { label: "洗浄スピードアップ枠", text: "資金洗浄を速くするための枠の数" },
];

export const PLOT_TITLES = [
  { lv: "Lv1", tier: "I", research: 50000, buy: 100000, unlocks: "Trailer（家）", sales: "+10%" },
  { lv: "Lv2", tier: "II", research: 200000, buy: 800000, unlocks: "Small House・エピックのヒューズ・Metal Fence", sales: "+20%" },
  { lv: "Lv3", tier: "III", research: 1000000, buy: 2000000, unlocks: "レジェンダリーのヒューズ・Concrete Fence", sales: "+30%" },
];

export const LANDMARKS = [
  { name: "Bunker", ja: "バンカー", icon: "▲", effect: "拠点のすべての建物とフェンス、集落の門の防御 +3", tip: "家がトレーラーのうちは防御5→8と効果大。スモールハウスで防御を固めたあとは差が小さい" },
  { name: "Reservoir", ja: "貯水池", icon: "≈", effect: "栽培の収穫が増えやすくなる（追加収穫のチャンス +50% という情報あり）", tip: "Grow Room で稼ぐなら、まず近くを探したい" },
  { name: "Laboratory", ja: "研究所", icon: "⚗", effect: "製造（ブリューイング）が20%速くなる", tip: "化学ラボを回す人向け" },
  { name: "Weapons Factory", ja: "武器工場", icon: "✚", effect: "武器が15%引き", tip: "撃ち合いが多い人、武器をよく買い直す人向け" },
  { name: "Gear Factory", ja: "装備工場", icon: "▣", effect: "装備が10%引き", tip: "アーマーや鉄板をよく買う人向け" },
  { name: "Shadow Market", ja: "闇市場", icon: "$", effect: "密輸品の詰め直しの儲けが増える", tip: "密輸品の作業台を使う人向け" },
  { name: "Abandoned Checkpoint", ja: "廃検問所", icon: "⛔", effect: "まわりが柵で囲われている。数字のボーナスはなし", tip: "" },
];

export const BASE_NOTES = [
  "集落を選ぶときは、ワールドマップで近くにどの特別な建物があるかを見る。隣り合っていればボーナスがもらえる",
  "いくつかの特別な建物に隣り合っていれば、ボーナスは重なる",
  "家を大きくしても、買えるアイテムのレベルは上がらない。それを決めるのは区画（地区）のレベル",
  "区画を Lv2・Lv3 に上げると、拠点は家ごと引っ越しできる（襲撃中を除く）",
  "家も建物も、ワイプ（7日ごと）で全部なくなる",
];

export const FUSES = [
  { rarity: "アンコモン（緑）", points: 1 },
  { rarity: "エピック（紫）", points: 3 },
  { rarity: "レジェンダリー（オレンジ）", points: 5 },
  { rarity: "エキゾチック（赤）", points: 20 },
];

export const DECODERS = [
  { rarity: "アンコモン", points: 1 },
  { rarity: "エピック", points: 3 },
  { rarity: "レジェンダリー", points: 5 },
];
