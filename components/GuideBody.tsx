import Link from "next/link";
import { GUIDES } from "@/lib/content";

// プレビューでも使えるように本文だけ分けておく
export default function GuideBody({ slug }: { slug: string }) {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) return null;
  return (
    <>
      <p className="muted" style={{ margin: "0 0 6px" }}>
        <Link href="/guides">← ガイド一覧</Link>
      </p>
      <h1 style={{ fontSize: 32 }}>Street Smarts</h1>
      <div className="card">
        <span className="tag y">{g.tag}</span>
        <h2 style={{ fontSize: 20 }}>{g.title}</h2>
        <p className="muted" style={{ margin: 0 }}>
          {g.lead}
        </p>
      </div>
      {g.sections.map((s) => (
        <div className="card" key={s.h}>
          <h2>{s.h}</h2>
          {s.p?.map((t) => (
            <p key={t} style={{ margin: "0 0 8px" }}>
              {t}
            </p>
          ))}
          {s.list && (
            <ul className="todo">
              {s.list.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </>
  );
}
