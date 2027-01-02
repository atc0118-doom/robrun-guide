// ゲームデータ。ROB RUNは早期アクセス中なので、アップデートで変わったらここを書き換えるだけでOK。
// 金額は「研究費 + 購入費」（ドル）。不明な項目は 0 にしている。

export const DATA_UPDATED = "2027-01-02";

export type Item = {
  id: string;
  name: string;
  research: number;
  purchase: number;
};

export type Step = {
  id: string;
  title: string;
  when: string; // サーバー何日目の目安
  note: string;
  items: Item[];
  chooseOne?: boolean; // どれか1つ選べばよいステップ
};

export const ROUTE: Step[] = [
  {
    id: "s1",
    title: "ゴミ箱漁りと小さな店で元手を作る",
    when: "1日目",
    note: "マスクを着ける前に私服で下見。盗んだ物は同じ訪問のうちに売って現金化する。混合モードのソロは悪名（Notoriety）5から（12月10日のアップデート以降）。",
    items: [{ id: "trash", name: "ゴミ箱・小さな店（準備不要）", research: 0, purchase: 0 }],
  },
  {
    id: "s2",
    title: "銀行口座を開く",
    when: "1日目",
    note: "私服で開設。口座のお金は次のワイプまで守られる。研究費はガイドによって記載あり。",
    items: [{ id: "bank", name: "銀行口座", research: 5000, purchase: 0 }],
  },
  {
    id: "s3",
    title: "区画（Land Plot Title Lv1）を借りる",
    when: "1日目",
    note: "オーナーのいるセトルメントで賃貸の看板から借りる。Trailerが付いてきて、リスポーン地点になる。",
    items: [{ id: "lpt1", name: "Land Plot Title Lv1", research: 50000, purchase: 100000 }],
  },
  {
    id: "s4",
    title: "基本の強盗ギアをそろえる",
    when: "1〜2日目",
    note: "回収が早い装備。Action Cameraは拠点襲撃の影響を受けないが、マスク中に死ぬとバッグごと失う。",
    items: [
      { id: "lockpick", name: "Lockpick", research: 5000, purchase: 99 },
      { id: "sportsbag", name: "Sports Bag", research: 5000, purchase: 5000 },
      { id: "actioncam", name: "Action Camera", research: 5000, purchase: 15000 },
      { id: "kl545", name: "KL-545（Mk1で十分）", research: 25000, purchase: 6000 },
    ],
  },
  {
    id: "s5",
    title: "作業台をどちらか1つ",
    when: "2日目",
    note: "売り物を作る設備。両方は要らない。",
    chooseOne: true,
    items: [
      { id: "contraband", name: "Contraband Workbench", research: 20000, purchase: 20000 },
      { id: "cargowb", name: "Cargo Workbench", research: 5000, purchase: 15000 },
    ],
  },
  {
    id: "s6",
    title: "Grow Room と Grow Table",
    when: "1〜2日目",
    note: "強盗をしなくても稼げる、ソロの安定収入源。早く回すほど得。",
    items: [
      { id: "growroom", name: "Grow Room", research: 150000, purchase: 100000 },
      { id: "growtable", name: "Grow Table", research: 30000, purchase: 40000 },
    ],
  },
  {
    id: "s7",
    title: "拠点の守りを固める",
    when: "栽培が回り出したら",
    note: "稼ぎ頭の建物のセキュリティスロットにヒューズを差して防御値を上げる。",
    items: [
      { id: "fuse", name: "Electronic Fuse", research: 10000, purchase: 20000 },
      { id: "fence", name: "Mesh Fence", research: 25000, purchase: 15000 },
    ],
  },
  {
    id: "s8",
    title: "Land Plot Title Lv2 へ引っ越し",
    when: "3日目までに",
    note: "稼ぎの設備が全部回っている場合だけ。拠点は丸ごと一緒に移る（襲撃中を除く）。",
    items: [{ id: "lpt2", name: "Land Plot Title Lv2", research: 200000, purchase: 800000 }],
  },
];

export const SKIP_EARLY = [
  "Sergeant's Badge",
  "Small Safe",
  "Additional Collection",
  "Label Printer",
  "Locksmith Tools",
  "Mk2武器",
  "Fan",
  "Workshop",
  "栽培と並行の化学ラボ",
  "Tier1の車（Parking Terminalで無料レンタルできる）",
];

export const GOALS = [
  { label: "区画Lv1（研究＋購入）", amount: 150000 },
  { label: "栽培セット（Room＋Table）", amount: 320000 },
  { label: "区画Lv2（研究＋購入）", amount: 1000000 },
];

export const METHODS = ["店舗強盗", "銀行強盗", "カーゴ", "ゴミ箱漁り", "栽培", "警察", "その他"];

export const SOURCES = [
  { name: "MetaForge（強盗先）", url: "https://metaforge.app/rob-run/heists" },
  { name: "RobRunWiki.net（強盗先）", url: "https://robrunwiki.net/heist-targets/" },
  { name: "XP Journal（強盗先と道具）", url: "https://xpjournal.com/rob-run-what-to-rob/" },
  { name: "FullBoosts（大仕事）", url: "https://fullboosts.com/blog/rob-run/articles/rob-run-heists-guide-how-to-rob-loot-escape" },
  { name: "Timesaver（銀行強盗）", url: "https://timesaver.gg/blog/rob-run-bank-heist" },
  { name: "GAMES.GG（コレクション全セット）", url: "https://games.gg/rob-run/guides/rob-run-collection-table-list-every-set-item-and-crate-payout/" },
  { name: "Wikily（コレクションテーブル）", url: "https://wikily.gg/rob-run/collections/unique" },
  { name: "MetaForge（カーゴ）", url: "https://metaforge.app/rob-run/cargo" },
  { name: "U4GM（鍵とカード）", url: "https://www.u4gm.com/rob-run/blog-rob-run-all-keys-guide-locations-uses-and-how-to-get-them" },
  { name: "PlayNews（カーゴの集め方）", url: "https://www.playnews.gg/en/guides/rob-run-cargo-how-to-get-cargo-and-sell-it-to-smugglers" },
  { name: "Rob Run Wiki", url: "https://robrun-wiki.com/ja/" },
  { name: "Gamerch", url: "https://gamerch.com/rubrun/" },
  { name: "Wikily", url: "https://wikily.gg/rob-run/weed-farm-calculator" },
  { name: "MetaForge", url: "https://metaforge.app/rob-run/database/valuables" },
  { name: "Neonsect（更新履歴）", url: "https://neonsect.com/rob-run/rob-run-patch-notes-november/" },
  { name: "GAMES.GG（地区）", url: "https://games.gg/rob-run/guides/rob-run-map-every-district-looty-bay-and-key-locations/" },
  { name: "Timesaver（Looty Bay）", url: "https://timesaver.gg/blog/rob-run-map" },
  { name: "MetaForge（武器）", url: "https://metaforge.app/rob-run/best-weapons-in-rob-run" },
  { name: "Overgear（車両）", url: "https://overgear.com/guides/rob-run/best-cars/" },
  { name: "Timesaver（車両・レンタカー）", url: "https://timesaver.gg/blog/rob-run-cars" },
  { name: "MetaForge（車のパーツ）", url: "https://metaforge.app/rob-run/rob-run-vehicle-upgrades-every-car-part-car-and-trunk-size" },
  { name: "Rob Run Wiki（アイテムの大きさ・場所）", url: "https://robrun-wiki.com/en/wiki/valuables/" },
  { name: "RR-Wiki（家・区画・特別な建物）", url: "https://rr-wiki.com/en/guides/uchastok-i-dom-arenda-tituly-pereezd" },
  { name: "Wikily（拠点の防御）", url: "https://wikily.gg/rob-run/base-defense" },
  { name: "MetaForge（防御とデコーダー）", url: "https://metaforge.app/rob-run/base-defence-and-raiding-in-rob-run" },
  { name: "MetaForge（集落のオーナー）", url: "https://metaforge.app/rob-run/rob-run-settlements-guide" },
  { name: "RobRunWiki.net（集落）", url: "https://robrunwiki.net/settlements/" },
  { name: "MetaForge（アーマー・バッグ）", url: "https://metaforge.app/rob-run/best-body-armour-and-bags-in-rob-run" },
  { name: "GamingProMax（装備・薬）", url: "https://gamingpromax.com/rob-run-all-equipment-list/" },
  { name: "Wikily（アクションカメラ）", url: "https://wikily.gg/rob-run/tools/action-camera" },
  { name: "GAMES.GG（宝くじ）", url: "https://games.gg/rob-run/guides/rob-run-lottery-ticket-what-to-do-with-it-and-what-it-pays/" },
  { name: "MetaForge（Lenny's Motel・チップ）", url: "https://metaforge.app/rob-run/lennys-motel-guide-rob-run" },
  { name: "Timesaver（悪名）", url: "https://timesaver.gg/blog/rob-run-notoriety" },
  { name: "RobRun Wiki Hub（アイテム売値）", url: "https://robrunwikihub.com/items/" },
  { name: "Wikily（アイテム売値）", url: "https://wikily.gg/rob-run/valuables" },
  { name: "ROB RUN Wiki（アイテム一覧）", url: "https://robrunwiki.com/en/items/" },
  { name: "AllThings.How（更新履歴）", url: "https://allthings.how/rob-run-patch-notes/" },
  { name: "Timesaver（立ち退き権）", url: "https://timesaver.gg/blog/rob-run-eviction-right" },
  { name: "RR-Wiki（アイテム売値）", url: "https://rr-wiki.com/en/items" },
  { name: "MetaForge（拠点の設備）", url: "https://metaforge.app/rob-run/database/base" },
  { name: "AllThings.How（ロードマップ）", url: "https://allthings.how/rob-run-roadmap/" },
  { name: "MetaForge（今後の予定）", url: "https://metaforge.app/rob-run/upcoming-rob-run-features" },
  { name: "xBoosty（デコーダー）", url: "https://xboosty.com/blog/rob-run/how-to-get-decoders-in-rob-run-every-tier-and-where-they-drop-76" },
  { name: "MetaForge（アイテム個別ページ）", url: "https://metaforge.app/rob-run/database/all/page/6" },
  { name: "OutputLag（クリスマスアップデート）", url: "https://outputlag.com/guides/rob-run-christmas-update/" },
  { name: "MetaForge（鍵と道具の売値）", url: "https://metaforge.app/rob-run/database/keys-tools" },
  { name: "Wikily（道具・カーゴシート）", url: "https://wikily.gg/rob-run/tools" },
  { name: "GAMES.GG（警察バッジ）", url: "https://games.gg/rob-run/guides/rob-run-police-badges-guide/" },
  { name: "MetaForge（エキゾチック一覧）", url: "https://metaforge.app/rob-run/every-exotic-item-in-rob-run" },
  { name: "GGWTB（クリスマスアップデート）", url: "https://ggwtb.com/blog/rob-run-christmas-update-guide-gift-box-loot--police-car-nerfs-raid-rules" },
  { name: "Power Up Gaming（ギフトの売値）", url: "https://powerupgaming.co.uk/2026/12/21/rob-run-christmas-update-best-new-loot-gift-box-drops/" },
  { name: "RobRun Companion（アイテム売値）", url: "https://robruncompanion.com/items/" },
  { name: "Timesaver（研究費と購入費）", url: "https://timesaver.gg/blog/rob-run-shipments" },
  { name: "GamesFuze（最初に買う物）", url: "https://gamesfuze.com/guides/rob-run-best-investments-and-unlocks-to-buy-first/" },
  { name: "ROB RUN Wiki（更新情報）", url: "https://robrunwiki.com/en/updates/" },
  { name: "SteamDB（12月25日のビルド）", url: "https://steamdb.info/patchnotes/27672270/" },
  { name: "GAMES.GG（Powder）", url: "https://games.gg/rob-run/guides/where-to-find-powder/" },
  { name: "GAMES.GG（レジェンダリー一覧）", url: "https://games.gg/rob-run/guides/all-legendary-items/" },
  { name: "AllThings.How（薬物系のアイテム）", url: "https://allthings.how/games/rob-run/drugs/" },
  { name: "Wikily（鎮痛剤）", url: "https://wikily.gg/rob-run/medicine/painkillers" },
  { name: "MetaForge（Grow Table）", url: "https://metaforge.app/rob-run/database/grow-table" },
  { name: "MetaForge（12月29日のアップデート）", url: "https://metaforge.app/rob-run/rob-run-update-contracts-player-mail-cop-heist-payouts" },
  { name: "ROB RUN Info（12月29日のアップデート）", url: "https://robrun.info/en/updates/patch-2026-12-29/" },
  { name: "RobRunDB（12月29日のアップデート）", url: "https://robrundb.com/guide/december-29-2026-update" },
  { name: "RobRun City（アイテム売値）", url: "https://robrun.city/items" },
  { name: "Looty Bay Database（アイテム売値・大きさ）", url: "https://lootybay.com/database" },
  { name: "RobRun Codex（薬物系のアイテム）", url: "https://robruncodex.com/en/database/drugs/" },
  { name: "Wikily（拠点のアイテム）", url: "https://wikily.gg/rob-run/base-items/banknote-counter-money-workbench-speedup-3" },
  { name: "GAMES.GG（ヒューズの種類）", url: "https://games.gg/rob-run/guides/rob-run-fuses-red-fuse-all-types-how-to-get-them/" },
  { name: "GamerBlurb（宝くじ）", url: "https://gamerblurb.com/articles/rob-run-lottery-ticket-how-to-get-it-and-what-its-worth" },
  { name: "GamesFuze（鍵とカード33種の売値）", url: "https://gamesfuze.com/checklists/rob-run-keys-all-33-keys-and-what-they-open/" },
  { name: "TPose Gaming（USB Hacking Tool）", url: "https://tposegaming.com/rob-run-usb-hacking-tool/" },
  { name: "ShowGamer（USB Hacking Tool）", url: "https://showgamer.com/en/guides/7509-usb-vzlomshchik-v-rob-run-kak-poluchit-i-zarabotat-200-000" },
  { name: "Steam", url: "https://store.steampowered.com/app/4262460/" },
];

export const STEAM_APP_ID = 4262460;

export type Checked = Record<string, boolean>;

export function stepRemaining(step: Step, checked: Checked) {
  const costs = step.items.map((i) => ({ done: !!checked[i.id], cost: i.research + i.purchase }));
  if (step.chooseOne) {
    if (costs.some((c) => c.done)) return 0;
    return Math.min(...costs.map((c) => c.cost));
  }
  return costs.filter((c) => !c.done).reduce((a, c) => a + c.cost, 0);
}

export function stepDone(step: Step, checked: Checked) {
  return step.chooseOne ? step.items.some((i) => checked[i.id]) : step.items.every((i) => checked[i.id]);
}

export function routeRemaining(checked: Checked) {
  return ROUTE.reduce((a, s) => a + stepRemaining(s, checked), 0);
}

export function signedMoney(n: number) {
  return (n < 0 ? "−" : "") + money(Math.abs(Math.round(n)));
}

export function money(n: number) {
  return "$" + Math.round(n).toLocaleString("en-US");
}
