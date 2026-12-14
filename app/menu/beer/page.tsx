import { pageMetadata, paths } from "@/lib/seo";
import { ConsultationSection } from "@/components/Banners";
import Catalogue from "@/components/Catalogue";
import PhotoHero from "@/components/PhotoHero";

export const metadata = pageMetadata({
  path: paths.beer,
  title: "생맥주 메뉴",
  description: "다이린의 기린 이치방과 아사히 슈퍼드라이 생맥주를 비교해 보세요. 프로즌 나마비루부터 토마토와 레몬유자 비어볼까지 취향에 맞게 고를 수 있습니다.",
  keywords: [
    "다이린 맥주 메뉴", "기린 이치방 생맥주", "아사히 슈퍼드라이 생맥주",
    "기린 프로즌 나마비루", "아사히 블랙", "아이스 생맥주", "일본 생맥주",
    "후레시 나마비루", "토마토 비어볼", "레몬유자 비어볼",
  ],
  image: { url: "/images/beer-hero.webp", alt: "거품이 올라간 기린 이치방 생맥주" },
});

export default function BeerPage() {
  return <>
    <PhotoHero className="beer-hero" label="A better glass of beer." title={<>시원함이 다르다,<br />다이린 생맥주.</>} description="첫 모금부터 마지막 한 잔까지, 오늘의 맥주를 만나보세요." />
    <section className="catalogue section-pad beer-catalogue">
      <div className="shell">
        <div className="catalogue-heading">
          <p className="eyebrow">Two beers, endless possibilities.</p>
          <h2>좋은 한 잔에서 시작하는<br />다양한 취향.</h2>
          <p>기린과 아사히 생맥주를 시작으로, 토마토와 유자,<br className="pc-break" /> 아이스 맥주까지 오늘의 기분에 맞는 한 잔을 골라보세요.</p>
        </div>
        <Catalogue />
      </div>
    </section>
    <ConsultationSection mobileOnly />
  </>;
}
