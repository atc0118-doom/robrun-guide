"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", en: "HOME", ja: "トップ" },
  { href: "/wipe", en: "CHECKOUT", ja: "ワイプ" },
  { href: "/route", en: "SHIPMENTS", ja: "解放ルート" },
  { href: "/grow", en: "GROW", ja: "栽培" },
  { href: "/items", en: "FENCE", ja: "売値" },
  { href: "/map", en: "MAP", ja: "マップ" },
  { href: "/calc", en: "CASH", ja: "金策" },
  { href: "/scout", en: "SCOUT", ja: "下見" },
  { href: "/guides", en: "GUIDES", ja: "ガイド" },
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
