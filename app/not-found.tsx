import { PageIntro, TextLink } from "@/components/UI";

// Next.js가 404 응답에 추가하는 noindex만 남깁니다.
export const metadata = {
  title: "페이지를 찾을 수 없습니다 | 다이린",
  robots: null,
  keywords: null,
};

export default function NotFound() {
  return <PageIntro label="404" title="페이지를 찾을 수 없어요." description="주소를 확인하거나 다이린의 첫 화면에서 다시 시작해보세요."><TextLink href="/">다이린 홈으로</TextLink></PageIntro>;
}
