import { pageMetadata, paths } from "@/lib/seo";
import { branches, branchSearchName } from "@/lib/site-data";
import BranchDirectory from "@/components/BranchDirectory";
import PhotoHero from "@/components/PhotoHero";

export const metadata = pageMetadata({
  path: paths.branches,
  title: "매장 찾기",
  description: "서울 마곡, 부산 서면과 광안, 천안 불당, 전주 웨리단길, 김해 율하 등 지역별 다이린 매장을 찾고 네이버 지도에서 위치를 확인하세요.",
  keywords: [
    "다이린 매장 위치", "다이린 지점 찾기", "서울 다이린", "부산 다이린",
    "천안 다이린", "전주 다이린", "김해 다이린", "다이린 더 블랙",
    ...branches.map(branchSearchName),
  ],
  image: { url: "/images/store-illustration.webp", alt: "다이린 지점별 매장 외관 일러스트" },
});

export default function BranchesPage() {
  return <>
    <PhotoHero className="branches-hero" label="BRANCHES" title={<>좋은 맥주 한 잔,<br />생각보다 가까이에.</>} description="오늘 만날 다이린을 찾아보세요." />
    <section className="catalogue section-pad branch-catalogue"><div className="shell"><BranchDirectory /></div></section>
  </>;
}
