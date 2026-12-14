import type { Metadata } from "next";

export const siteOrigin = "https://www.dairin.co.kr";
export const siteName = "다이린 DAIRIN 공식 홈페이지";
export const instagramUrl = "https://www.instagram.com/dairin_official/";

// 사이트맵과 각 페이지의 canonical, og:url에 같은 주소를 사용합니다.
export const paths = {
  home: "/",
  about: "/about/aboutdairin/",
  beer: "/menu/beer/",
  food: "/menu/new/",
  branches: "/about/branches/",
  strength: "/about/strength/",
  opening: "/contact/open/",
  consultation: "/contact/consultation/",
  terms: "/terms/",
  privacy: "/privacy/",
} as const;

type PageInfo = {
  path: (typeof paths)[keyof typeof paths];
  title: string;
  description: string;
  keywords?: string[];
  image?: { url: string; alt: string };
};

export function pageMetadata({ path, title, description, keywords, image }: PageInfo): Metadata {
  const pageTitle = path === paths.home ? `${siteName} | ${title}` : `${title} | ${siteName}`;
  return {
    title: pageTitle,
    description,
    ...(keywords && { keywords: ["다이린", "DAIRIN", "다이린 공식 홈페이지", ...keywords] }),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName,
      title: pageTitle,
      description,
      url: path,
      images: image ? [image] : [],
    },
  };
}
