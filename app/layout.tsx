import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Noto_Sans_JP, Permanent_Marker, Special_Elite, Yellowtail } from "next/font/google";
import Header from "@/components/Header";
import FooterLinks from "@/components/FooterLinks";
import Link from "next/link";
import { DATA_UPDATED } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const sign = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--f-sign" });
const script = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--f-script" });
const type = Special_Elite({ weight: "400", subsets: ["latin"], variable: "--f-type" });
const hand = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--f-hand" });
const jp = Noto_Sans_JP({ weight: ["400", "700"], subsets: ["latin"], variable: "--f-jp", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ROB RUN（ロブラン）攻略｜強盗先・売値・武器・ワイプ時間【非公式】", template: "%s | ROB RUN 攻略（非公式）" },
  description: "ROB RUN（ロブラン）の日本語攻略サイト。強盗先28か所の儲けと必要な道具、アイテム売値、武器、車、鍵、マップ、ワイプタイマー、栽培タイマー、金策計算。",
  openGraph: { type: "website", locale: "ja_JP", siteName: "ROB RUN 攻略（非公式）" },
  twitter: { card: "summary_large_image" },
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
            非公式のファンツールです。開発元とは関係ありません。数値はアップデートで変わります（データ更新日：{DATA_UPDATED}）。{" "}
            <Link href="/about">データについて・参考サイト</Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
