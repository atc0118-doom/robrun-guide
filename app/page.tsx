"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { KEYS, useStored } from "@/lib/useStored";
import { EMPTY_WIPE, REGIONS, Region, WipeSettings, formatJst, nextOpen, serverDay, splitRemaining, SERVER_DAYS } from "@/lib/wipe";
import { usePlayers } from "@/lib/usePlayers";
import { GUIDES, NEWS } from "@/lib/content";
import { ITEMS } from "@/lib/items";
import { CARS, WEAPONS } from "@/lib/arsenal";
import { DATA_UPDATED } from "@/lib/data";
import { HEISTS } from "@/lib/heists";
import NextMove from "@/components/NextMove";
import SearchBox from "@/components/SearchBox";

const TOOLS = [
  { href: "/heists", en: "HIT LIST", ja: "強盗先28か所", icon: "✦" },
  { href: "/plan", en: "GAME PLAN", ja: "作戦ルートと40分タイマー", icon: "➤" },
  { href: "/wipe", en: "CHECKOUT", ja: "ワイプの残り時間", icon: "⏱" },
  { href: "/route", en: "SHIPMENTS", ja: "解放ルートと費用", icon: "☑" },
  { href: "/grow", en: "GREEN HOUSE", ja: "栽培タイマー", icon: "♣" },
  { href: "/items", en: "THE FENCE", ja: "売値＋悪名ボーナス", icon: "$" },
  { href: "/collections", en: "COLLECTOR", ja: "コレクション34セット", icon: "❖" },
  { href: "/cargo", en: "CARGO", ja: "積み荷の値段", icon: "▤" },
  { href: "/keys", en: "KEY RING", ja: "鍵とカード33種", icon: "⚿" },
  { href: "/weapons", en: "ARMORY", ja: "武器一覧", icon: "✚" },
  { href: "/gear", en: "CLOSET", ja: "アーマー・バッグ・薬", icon: "▣" },
  { href: "/specials", en: "ODD JOBS", ja: "カメラ・宝くじ・カジノ", icon: "★" },
  { href: "/vehicles", en: "GARAGE", ja: "車両一覧", icon: "◐" },
  { href: "/map", en: "THE MAP", ja: "手書きマップ", icon: "⌖" },
  { href: "/base", en: "HOME SWEET", ja: "家・拠点のボーナス", icon: "⌂" },
  { href: "/calc", en: "DIRTY MONEY", ja: "金策計算", icon: "¥" },
  { href: "/scout", en: "CASING", ja: "強盗の下見メモ", icon: "◎" },
  { href: "/glossary", en: "SLANG", ja: "用語集", icon: "A" },
  { href: "/faq", en: "FRONT DESK", ja: "よくある質問", icon: "?" },
  { href: "/players", en: "WHO'S IN", ja: "同時接続数", icon: "☺" },
];

const TRIVIA = [
  { q: "いちばん連射が速い武器は？", a: "AP Scalar（毎分1,000発）", href: "/weapons" },
  { q: "悪名Lv5だと Fence の買い取りはどれだけ上がる？", a: "+50%", href: "/items" },
  { q: "栽培の装備を全部付けると1サイクルは？", a: "1時間 → 30分", href: "/grow" },
  { q: "最速の車は？", a: "Buletti Soltempra（$10,000,000）", href: "/vehicles" },
  { q: "コレクションを3つそろえると？", a: "セットの格で$50,000〜$500,000の箱になる", href: "/collections" },
];

function hms(ms: number) {
  const r = splitRemaining(ms);
  return `${r.d ? r.d + "D " : ""}${String(r.h).padStart(2, "0")}:${String(r.m).padStart(2, "0")}:${String(r.s).padStart(2, "0")}`;
}

export default function Home() {
  const [wipe] = useStored<WipeSettings>(KEYS.wipe, EMPTY_WIPE);
  const { count, error } = usePlayers();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const left = wipe.wipeAt ? wipe.wipeAt - now : null;
  const day = serverDay(wipe, now);
  const latest = NEWS[0];

  const stats = [
    { label: "今プレイ中", value: count === null ? (error ? "—" : "…") : count.toLocaleString("en-US"), href: "/players", live: true },
    { label: "強盗先", value: String(HEISTS.length), href: "/heists" },
    { label: "アイテム", value: String(ITEMS.length), href: "/items" },
    { label: "武器", value: String(WEAPONS.length), href: "/weapons" },
    { label: "車両", value: String(CARS.length), href: "/vehicles" },
    { label: "データ更新", value: DATA_UPDATED.slice(5).replace("-", "/"), href: "/news" },
  ];

  return (
    <>
      <h1>Welcome, Hobo</h1>
      <p className="sub">ROB RUN の非公式 攻略ツール。強盗先、売値、武器、ワイプをひとつの宿で。</p>

      <SearchBox limit={6} />
      <NextMove now={now} />

      <div className="statrow">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className={"stat " + (s.live ? "live" : "")}>
            <b>{s.value}</b>
            <span>
              {s.live && <i className="dot" />}
              {s.label}
            </span>
          </Link>
        ))}
      </div>

      <div className="hubtop events">
        <div className="card">
          <span className="tag y">NEXT EVENTS</span>
          <table>
            <tbody>
              <tr>
                <td>
                  <Link href="/wipe">自分のサーバーのワイプ</Link>
                  <div className="muted" style={{ fontSize: 11 }}>
                    {left !== null && left > 0 ? `${day}/${SERVER_DAYS}日目・${formatJst(wipe.wipeAt as number)}` : "タップして設定"}
                  </div>
                </td>
                <td className="num" style={{ color: left !== null && left > 0 && left < 7200000 ? "var(--danger)" : undefined }}>
                  {left !== null && left > 0 ? hms(left) : "--:--"}
                </td>
              </tr>
              {(Object.keys(REGIONS) as Region[]).map((r) => {
                const t = nextOpen(r, now);
                return (
                  <tr key={r}>
                    <td>
                      {REGIONS[r].label}の新サーバー
                      <div className="muted" style={{ fontSize: 11 }}>
                        {formatJst(t)}
                      </div>
                    </td>
                    <td className="num">{hms(t - now)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <Link href="/news" className="card cardlink news">
          <span className="tag r">NEW {latest.date.replace(/-/g, ".")}</span>
          <h2 style={{ marginBottom: 4 }}>{latest.title}</h2>
          <p className="muted" style={{ margin: 0 }}>
            {latest.points[0]}
          </p>
          <p className="accent" style={{ margin: "6px 0 0", fontSize: 13 }}>
            アップデート情報をすべて見る →
          </p>
        </Link>
      </div>

      <h2 className="section">TOOLS & DATA</h2>
      <div className="tiles">
        {TOOLS.map((t) => (
          <Link key={t.href} href={t.href} className="tile">
            <span className="ticon">{t.icon}</span>
            <b>{t.en}</b>
            <span>{t.ja}</span>
          </Link>
        ))}
      </div>

      <h2 className="section">DID YOU KNOW?</h2>
      <div className="cols2">
        {TRIVIA.map((t) => (
          <Link key={t.q} href={t.href} className="card cardlink trivia">
            <div className="muted" style={{ fontSize: 13 }}>
              {t.q}
            </div>
            <div className="answer">{t.a}</div>
          </Link>
        ))}
      </div>

      <h2 className="section">GUIDES</h2>
      <div className="cols3">
        {GUIDES.slice(0, 3).map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="card cardlink">
            <span className="pill" style={{ float: "right" }}>
              {g.tag}
            </span>
            <h2 style={{ marginBottom: 2 }}>{g.title}</h2>
            <p className="muted" style={{ margin: 0 }}>
              {g.lead}
            </p>
          </Link>
        ))}
      </div>
      <p>
        <Link href="/guides">ガイドをすべて見る →</Link>
      </p>
    </>
  );
}
