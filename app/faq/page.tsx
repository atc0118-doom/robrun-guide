import Link from "next/link";
import { FAQS } from "@/lib/reference";

export const metadata = { title: "よくある質問 | ROB RUN 攻略ツール（非公式）" };

export default function FaqPage() {
  return (
    <>
      <h1>Front Desk</h1>
      <p className="sub">よくある質問。フロントで聞かれることにまとめて答えます</p>
      {FAQS.map((f, i) => (
        <details className="card faq" key={f.q} open={i < 3}>
          <summary>
            <span className="qmark">Q</span>
            {f.q}
          </summary>
          <p>{f.a}</p>
          {f.link && (
            <p style={{ margin: 0 }}>
              <Link href={f.link.href}>{f.link.label} →</Link>
            </p>
          )}
        </details>
      ))}
    </>
  );
}
