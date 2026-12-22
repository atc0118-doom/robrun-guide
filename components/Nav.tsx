"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const LINKS = [
  { href: "/", en: "HOME", ja: "トップ" },
  { href: "/heists", en: "HEISTS", ja: "強盗先" },
  { href: "/plan", en: "PLAN", ja: "作戦" },
  { href: "/wipe", en: "CHECKOUT", ja: "ワイプ" },
  { href: "/route", en: "SHIPMENTS", ja: "解放ルート" },
  { href: "/grow", en: "GROW", ja: "栽培" },
  { href: "/items", en: "FENCE", ja: "売値" },
  { href: "/weapons", en: "GUNS", ja: "武器" },
  { href: "/gear", en: "GEAR", ja: "装備" },
  { href: "/vehicles", en: "CARS", ja: "車両" },
  { href: "/base", en: "BASE", ja: "家・拠点" },
  { href: "/map", en: "MAP", ja: "マップ" },
  { href: "/guides", en: "GUIDES", ja: "ガイド" },
  { href: "/faq", en: "FAQ", ja: "質問" },
  { href: "/news", en: "NEWS", ja: "更新情報" },
];

export default function Nav() {
  const path = usePathname();
  const active = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));
  return (
    <nav className="nav">
      <div className="wrap navin">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className={active(l.href) ? "active" : ""}>
            <small>{l.en}</small>
            <em>{l.ja}</em>
          </Link>
        ))}
      </div>
    </nav>
  );
}
