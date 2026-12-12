import Link from "next/link";
import { GUIDES } from "@/lib/content";

export const metadata = { title: "ガイド | ROB RUN 攻略ツール（非公式）" };

export default function GuidesPage() {
  return (
    <>
      <h1>Street Smarts</h1>
      <p className="sub">知っておくと得する ROB RUN の基本</p>
      <div className="cols2">
      {GUIDES.map((g, i) => (
        <Link key={g.slug} href={`/guides/${g.slug}`} className="card cardlink">
          <span className="tag">FILE {String(i + 1).padStart(2, "0")}</span>
          <span className="pill" style={{ float: "right" }}>
            {g.tag}
          </span>
          <h2>{g.title}</h2>
          <p className="muted" style={{ margin: 0 }}>
            {g.lead}
          </p>
        </Link>
      ))}
      </div>
    </>
  );
}
