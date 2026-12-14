import { pageMetadata, paths } from "@/lib/seo";
import { Strengths } from "@/components/Franchise";
import { ConsultationSection } from "@/components/Banners";
import PhotoHero from "@/components/PhotoHero";
import { TextLink } from "@/components/UI";

export const metadata = pageMetadata({
  path: paths.strength,
  title: "창업 경쟁력",
  description: "제조사 직배송과 두 가지 생맥주를 활용한 메뉴 구성, 케그를 열 때 나오는 거품까지 활용하는 다이린의 매장 운영 방식을 소개합니다.",
  keywords: ["다이린 창업 경쟁력", "생맥주 직배송", "맥주집 운영", "생맥주 케그", "주점 프랜차이즈"],
  image: { url: "/images/pour-beer.jpg", alt: "매장에서 기린 생맥주를 따르는 모습" },
});

export default function StrengthPage() {
  return <>
    <PhotoHero className="beer-hero" label="THE DAIRIN DIFFERENCE" title={<>더 가볍게 운영하고,<br />더 오래 함께하도록.</>} description="좋은 맥주의 매력을 매장 운영의 기본으로 삼습니다." />
    <Strengths />
    <div className="shell section-pad"><TextLink href="/contact/open/#costs">매장 개설 비용 및 절차 보기</TextLink></div>
    <ConsultationSection background />
  </>;
}
