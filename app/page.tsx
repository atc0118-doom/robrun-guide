"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { KEYS, useStored } from "@/lib/useStored";
import { EMPTY_WIPE, WipeSettings, formatJst, serverDay, splitRemaining, SERVER_DAYS } from "@/lib/wipe";
import { usePlayers } from "@/lib/usePlayers";
import { GUIDES, NEWS } from "@/lib/content";

const TOOLS = [
  { href: "/wipe", en: "CHECKOUT", ja: "ワイプの残り時間", icon: "⏱" },
  { href: "/route", en: "SHIPMENTS", ja: "解放ルートと費用", icon: "☑" },
  { href: "/grow", en: "GREEN HOUSE", ja: "栽培タイマー", icon: "♣" },
  { href: "/items", en: "THE FENCE", ja: "アイテム売値", icon: "$" },
  { href: "/map", en: "THE MAP", ja: "ピン打ちマップ", icon: "⌖" },
  { href: "/calc", en: "DIRTY MONEY", ja: "金策計算", icon: "¥" },
  { href: "/scout", en: "CASING", ja: "強盗の下見メモ", icon: "◎" },
  { href: "/players", en: "WHO'S IN", ja: "同時接続数", icon: "☺" },
];

export default function Home() {
  const [wipe] = useStored<WipeSettings>(KEYS.wipe, EMPTY_WIPE);
  const { count, error } = usePlayers();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const left = wipe.wipeAt ? wipe.wipeAt - now : null;
  const r = splitRemaining(left ?? 0);
  const day = serverDay(wipe, now);
  const latest = NEWS[0];

  return (
    <>
      <h1>Welcome, Hobo</h1>
      <p className="sub">ROB RUN の非公式 攻略ツール。ワイプ、栽培、売値、マップをひとつの宿で。</p>

      <div className="hubtop">
        <Link href="/wipe" className="card cardlink mini">
          <span className="tag y">CHECKOUT</span>
          {left !== null && left > 0 ? (
            <>
              <div className="minibig">
                {r.d}D {String(r.h).padStart(2, "0")}:{String(r.m).padStart(2, "0")}
                <small>:{String(r.s).padStart(2, "0")}</small>
              </div>
              <div className="muted" style={{ fontSize: 11 }}>
                {day}/{SERVER_DAYS}日目・{formatJst(wipe.wipeAt as number)}
              </div>
            </>
          ) : (
            <>
              <div className="minibig">--:--</div>
              <div className="muted" style={{ fontSize: 11 }}>
                {left !== null ? "ワイプ済み。次のサーバーを設定" : "タップして自分のサーバーを設定"}
              </div>
            </>
          )}
        </Link>
        <Link href="/players" className="card cardlink mini">
          <span className="tag">LIVE</span>
          <div className="minibig teal">{count === null ? (error ? "—" : "…") : count.toLocaleString("en-US")}</div>
          <div className="muted" style={{ fontSize: 11 }}>
            今プレイ中（Steam）
          </div>
        </Link>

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

      <h2 className="section">TOOLS</h2>
      <div className="tiles">
        {TOOLS.map((t) => (
          <Link key={t.href} href={t.href} className="tile">
            <span className="ticon">{t.icon}</span>
            <b>{t.en}</b>
            <span>{t.ja}</span>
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
