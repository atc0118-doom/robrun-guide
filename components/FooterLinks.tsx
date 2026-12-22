import Link from "next/link";

const ALL = [
  ["/", "トップ"],
  ["/search", "検索"],
  ["/heists", "強盗先"],
  ["/plan", "作戦ルート"],
  ["/wipe", "ワイプ"],
  ["/route", "解放ルート"],
  ["/grow", "栽培タイマー"],
  ["/items", "アイテム売値"],
  ["/weapons", "武器"],
  ["/gear", "装備"],
  ["/specials", "特殊アイテム"],
  ["/vehicles", "車両"],
  ["/map", "マップ"],
  ["/base", "家・拠点"],
  ["/calc", "金策計算"],
  ["/scout", "下見メモ"],
  ["/players", "同接数"],
  ["/guides", "ガイド"],
  ["/glossary", "用語集"],
  ["/faq", "よくある質問"],
  ["/news", "アップデート情報"],
  ["/about", "データについて"],
];

export default function FooterLinks() {
  return (
    <p className="footlinks">
      {ALL.map(([href, label]) => (
        <Link key={href} href={href}>
          {label}
        </Link>
      ))}
    </p>
  );
}
