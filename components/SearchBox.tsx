"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { search } from "@/lib/search";

const SUGGEST = ["ドリル", "銀行", "卵", "悪名", "KL-545", "鍵"];

export default function SearchBox({ limit = 60 }: { limit?: number }) {
  const [q, setQ] = useState("");
  const [more, setMore] = useState(false);
  const hits = useMemo(() => search(q), [q]);
  const shown = hits.slice(0, more ? 60 : limit);

  return (
    <div className="card">
      <span className="tag y">SEARCH</span>
      <input
        type="search"
        aria-label="サイト内検索"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setMore(false);
        }}
        placeholder="強盗先・アイテム・武器・用語をまとめて検索"
      />
      {!q.trim() && (
        <div className="row" style={{ marginTop: 8 }}>
          {SUGGEST.map((s) => (
            <button key={s} className="ghost small" onClick={() => setQ(s)}>
              {s}
            </button>
          ))}
        </div>
      )}
      {q.trim() && (
        <div aria-live="polite">
          <p className="muted" style={{ margin: "8px 0 0" }}>
            {hits.length ? `${hits.length}件` : "見つかりませんでした。短い言葉か英語名でも試してください。"}
          </p>
          {shown.map((h, i) => (
            <Link key={h.kind + h.title + i} href={h.href} className="hit">
              <span className="pill">{h.kind}</span>
              <span className="hitbody">
                <b>{h.title}</b>
                <small>{h.text}</small>
              </span>
              {h.value && <span className="cash">{h.value}</span>}
            </Link>
          ))}
          {hits.length > shown.length && !more && (
            <button className="ghost small" style={{ marginTop: 8 }} onClick={() => setMore(true)}>
              もっと見る
            </button>
          )}
        </div>
      )}
    </div>
  );
}
