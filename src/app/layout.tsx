import type { Metadata } from "next";
import { Noto_Sans_JP, Montserrat } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "司法書士のご相談なら司法書士法人SUZUKI事務所へ",
  description:
    "債務整理、不動産登記、商業登記、遺言・相続等に関してお困りの方はぜひお気軽にご相談ください。東京都新宿区の司法書士法人SUZUKI事務所。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} ${montserrat.variable}`}>
        {children}
      </body>
    </html>
  );
}
