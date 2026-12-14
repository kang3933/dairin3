import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteName, siteOrigin } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: siteName,
  applicationName: siteName,
  publisher: "다이린 DAIRIN",

  // 홈의 기본 키워드입니다. 하위 페이지는 해당 주제에 맞게 따로 지정합니다.
  keywords: [
    "다이린", "DAIRIN", "다이린 공식 홈페이지", "다이린 공식 웹사이트",
    "다이린 홈페이지", "다이린 오피셜", "DAIRIN Beer Pub",
    "다이린 메뉴", "다이린 생맥주", "다이린 안주", "다이린 메뉴 가격",
    "기린 생맥주", "기린 이치방", "아사히 생맥주", "아사히 슈퍼드라이",
    "일본식 생맥주", "생맥주 전문점", "나마비루", "프로즌 생맥주", "비어볼",
    "다이린 매장 찾기", "다이린 지점", "부산 다이린", "서울 다이린",
    "다이린 가맹문의", "다이린 창업 비용", "다이린 창업 상담",
    "맥주 프랜차이즈", "맥주집 창업", "생맥주 전문점 창업", "주점 창업",
  ],

  robots: { index: true, follow: true },
  verification: {
    other: {
      "naver-site-verification":
        "29a2ccf25ca6b71929be7be9db4b2bfd8cd93e9d",
    },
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
