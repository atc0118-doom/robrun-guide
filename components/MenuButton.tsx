"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const GROUPS = [
  {
    title: "TOOLS",
    ja: "道具",
    links: [
      ["/search", "⌕", "サイト内検索"],
      ["/plan", "➤", "作戦ルートと40分タイマー"],
      ["/wipe", "⏱", "ワイプの残り時間"],
      ["/route", "☑", "解放ルート"],
      ["/grow", "♣", "栽培タイマー"],
      ["/calc", "¥", "金策計算"],
      ["/scout", "◎", "強盗の下見メモ"],
      ["/map", "⌖", "マップ"],
      ["/base", "⌂", "家・拠点・集落のオーナー"],
      ["/players", "☺", "同時接続数"],
    ],
  },
  {
    title: "DATA",
    ja: "データ",
    links: [
      ["/heists", "✦", "強盗先（28）"],
      ["/items", "$", "アイテム売値"],
      ["/collections", "❖", "コレクションセット（34）"],
      ["/cargo", "▤", "カーゴの値段"],
      ["/keys", "⚿", "鍵とカード（33）"],
      ["/specials", "★", "特殊アイテム（カメラ・宝くじ・カジノ）"],
      ["/weapons", "✚", "武器"],
      ["/gear", "▣", "装備（アーマー・バッグ・薬）"],
      ["/vehicles", "◐", "車両・パーツ"],
      ["/glossary", "A", "用語集"],
    ],
  },
  {
    title: "READ",
    ja: "読み物",
    links: [
      ["/guides", "✎", "ガイド"],
      ["/faq", "?", "よくある質問"],
      ["/news", "!", "アップデート情報"],
      ["/about", "i", "データについて"],
    ],
  },
];

export default function MenuButton() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button className="menubtn" onClick={() => setOpen(true)} aria-label="すべてのページ">
        <span className="burger" />
        MENU
      </button>
      {open && (
        <div className="menuoverlay" onClick={() => setOpen(false)}>
          <div className="menupanel" onClick={(e) => e.stopPropagation()}>
            <div className="row" style={{ justifyContent: "space-between", marginBottom: 4 }}>
              <div className="menutitle">Room Directory</div>
              <button className="ghost small" onClick={() => setOpen(false)}>
                閉じる ✕
              </button>
            </div>
            <Link href="/" className={"menulink " + (path === "/" ? "on" : "")} onClick={() => setOpen(false)}>
              <i>⌂</i>トップ
            </Link>
            {GROUPS.map((g) => (
              <div key={g.title} className="menugroup">
                <div className="menuhead">
                  {g.title} <span>{g.ja}</span>
                </div>
                <div className="menugrid">
                  {g.links.map(([href, icon, label]) => (
                    <Link
                      key={href}
                      href={href}
                      className={"menulink " + (path === href || path.startsWith(href + "/") ? "on" : "")}
                      onClick={() => setOpen(false)}
                    >
                      <i>{icon}</i>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
