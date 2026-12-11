"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", en: "CHECKOUT", ja: "ワイプ" },
  { href: "/route", en: "SHIPMENTS", ja: "解放ルート" },
  { href: "/calc", en: "CASH", ja: "金策" },
  { href: "/scout", en: "SCOUT", ja: "下見" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="nav">
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href} className={path === l.href ? "active" : ""}>
          <small>{l.en}</small>
          <em>{l.ja}</em>
        </Link>
      ))}
    </nav>
  );
}
