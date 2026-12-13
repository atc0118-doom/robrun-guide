import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Noto_Sans_JP, Permanent_Marker, Special_Elite, Yellowtail } from "next/font/google";
import Header from "@/components/Header";
import FooterLinks from "@/components/FooterLinks";
import { DATA_UPDATED, SOURCES } from "@/lib/data";
import "./globals.css";

const sign = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--f-sign" });
const script = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--f-script" });
const type = Special_Elite({ weight: "400", subsets: ["latin"], variable: "--f-type" });
const hand = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--f-hand" });
const jp = Noto_Sans_JP({ weight: ["400", "700"], subsets: ["latin"], variable: "--f-jp", preload: false });

export const metadata: Metadata = {
  title: "ROB RUN 攻略ツール（非公式）",
  description: "ROB RUNのワイプタイマー、解放ルートのチェックリスト、金策計算、強盗の下見メモ。",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f0a0d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${sign.variable} ${script.variable} ${type.variable} ${hand.variable} ${jp.variable}`}>
      <body>
        <Header />
        <main className="main">{children}</main>
        <footer className="footer">
          <FooterLinks />
          <p>
            非公式のファンツールです。開発元とは関係ありません。ROB RUNは早期アクセス中のため、数値はアップデートで変わります（データ更新日：{DATA_UPDATED}）。
          </p>
          <p>
            参考：
            {SOURCES.map((s, i) => (
              <span key={s.url}>
                {i > 0 && " / "}
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.name}
                </a>
              </span>
            ))}
          </p>
          <p>記録したデータはこの端末のブラウザにだけ保存されます。</p>
        </footer>
      </body>
    </html>
  );
}
