import { pageMetadata, paths } from "@/lib/seo";
import Franchise from "@/components/Franchise";

export const metadata = pageMetadata({
  path: paths.opening,
  title: "가맹점 창업 비용과 개설 절차",
  description: "다이린 가맹비, 교육비, 인테리어와 장비 비용을 항목별로 확인하세요. 상권 검토부터 매장 오픈까지의 절차와 자주 묻는 질문을 안내합니다.",
  keywords: [
    "다이린 창업", "다이린 창업 비용", "다이린 가맹비", "다이린 가맹점 개설",
    "맥주집 창업 비용", "생맥주 프랜차이즈", "주점 창업 절차", "업종 변경 창업",
  ],
  image: { url: "/images/pub-room.webp", alt: "다이린 매장의 좌석과 실내 인테리어" },
});

export default Franchise;
