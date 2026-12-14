import { pageMetadata, paths } from "@/lib/seo";
import { ConsultationSection } from "@/components/Banners";

export const metadata = pageMetadata({
  path: paths.consultation,
  title: "가맹 상담 신청",
  description: "다이린 가맹점 개설을 위한 상담을 신청하세요. 희망 지역과 맥주 종류를 선택하고 창업 비용이나 매장 운영에 관한 질문을 남길 수 있습니다.",
  keywords: ["다이린 가맹문의", "다이린 창업 상담", "다이린 지점 개설", "맥주집 창업 문의", "주점 가맹 상담"],
  image: { url: "/images/consultation-bg.webp", alt: "다이린 매장 간판을 설치하는 모습" },
});

export default function ConsultationPage() {
  return <ConsultationSection background standalone />;
}
