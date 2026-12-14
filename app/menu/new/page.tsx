import { pageMetadata, paths } from "@/lib/seo";
import { foodItems } from "@/lib/site-data";
import { ConsultationSection } from "@/components/Banners";
import FoodMenu from "@/components/FoodMenu";
import PhotoHero from "@/components/PhotoHero";

export const metadata = pageMetadata({
  path: paths.food,
  title: "안주 메뉴와 가격",
  description: "다이린의 안주 메뉴와 가격을 한눈에 확인하세요. 갑오징어구이, 새우 덴푸라, 소세지 야끼, 떠먹는 페퍼로니 피자 등 생맥주와 어울리는 요리를 소개합니다.",
  keywords: ["다이린 안주 메뉴", "다이린 메뉴 가격", "생맥주 안주", ...foodItems.map((item) => item.name)],
  image: { url: "/images/food-hero.webp", alt: "다이린 접시에 담은 맥주 안주" },
});

export default function FoodPage() {
  return <>
    <PhotoHero className="food-hero" label="Perfect food for fresh beer." title={<>한 잔을 부르는 맛.</>} description="생맥주와 더 잘 어울리는 다이린의 안주 메뉴" />
    <section className="catalogue section-pad food-catalogue"><div className="shell"><FoodMenu /></div></section>
    <ConsultationSection mobileOnly />
  </>;
}
