
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dairin.co.kr"),

  title: {
    default: "다이린 DAIRIN | 달라도 다이린입니다.",
    template: "%s · 다이린 DAIRIN",
  },

  description:
    "기린과 아사히 생맥주를 즐기는 다이린. 대표 메뉴, 가까운 매장, 창업 안내를 확인하세요.",

  keywords: [
    "다이린",
    "DAIRIN",
    "기린 생맥주",
    "아사히 생맥주",
    "일본식 생맥주",
    "생맥주 전문점",
    "맥주 프랜차이즈",
    "맥주집 창업",
    "주점 창업",
    "다이린 가맹문의",
    "다이린 홈페이지",
  ],

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    other: {
      "naver-site-verification":
        "29a2ccf25ca6b71929be7be9db4b2bfd8cd93e9d",
    },
  },

  openGraph: {
    title: "다이린 DAIRIN | 달라도 다이린입니다.",
    description:
      "기린과 아사히 생맥주를 한곳에서. 맛있는 생맥주와 합리적인 가격의 안주를 즐길 수 있는 일본식 생맥주 전문점 다이린.",
    url: "https://www.dairin.co.kr",
    siteName: "다이린 DAIRIN",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body id="top">
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
