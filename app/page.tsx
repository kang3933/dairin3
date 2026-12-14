import { ConsultationSection, FranchiseBanner } from "@/components/Banners";
import { Icon } from "@/components/Icon";
import InlineVideo from "@/components/InlineVideo";
import { instagramUrl, pageMetadata, paths, siteName, siteOrigin } from "@/lib/seo";

export const metadata = pageMetadata({
  path: paths.home,
  title: "기린·아사히 생맥주",
  description: "일본식 생맥주 전문점 다이린 공식 홈페이지입니다. 기린과 아사히 생맥주, 안주 메뉴와 가격을 살펴보고 가까운 매장을 찾거나 가맹 상담을 신청하세요.",
  image: { url: "/images/pub-night.webp", alt: "다이린 간판이 켜진 저녁 매장 전경" },
});

const organizationId = `${siteOrigin}/#organization`;
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: "다이린",
    alternateName: "DAIRIN",
    url: `${siteOrigin}/`,
    logo: `${siteOrigin}/images/dairinlogo.png`,
    sameAs: [instagramUrl],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "다이린",
    alternateName: ["DAIRIN", siteName],
    url: `${siteOrigin}/`,
    inLanguage: "ko-KR",
    publisher: { "@id": organizationId },
  },
];

const dishes = [
  ["sausage", "소세지 야끼"],
  ["hamburg", "함박카츠"],
  ["grilledfish", "토리야끼"],
];

export default function HomePage() {
  return <>
    {structuredData.map((data) => (
      <script
        key={data["@type"]}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
    ))}
    <section className="main-hero">
      <InlineVideo src="/videos/dairin-hero.mp4" poster="/images/main-poster.webp" mobilePoster="/images/pub-night.webp" label="다이린 메인 영상" className="main-hero-media" />
      <div className="shell main-hero-content">
        <p className="eyebrow">{siteName}</p>
        <h1>안녕하세요<br />달라도 다이린입니다.</h1>
        <div className="actions">
          <a className="button button-yellow" href="/about/branches/">가까운 다이린 찾기 <Icon name="arrow" size={17} /></a>
          <a className="button button-glass" href="#consultation">창업 문의 <Icon name="arrow" size={17} /></a>
        </div>
      </div>
    </section>
    <section className="home-beer section-pad">
      <div className="shell home-beer-layout">
        <div className="home-beer-copy">
          <h2>맥주에 진심인 집, 다이린.</h2>
          <p>기린 이치방과 아사히 슈퍼드라이를 생맥주로 만나보세요.</p>
        </div>
        <InlineVideo src="/videos/dairin-beer.mp4" poster="/images/pour-poster.webp" label="다이린 생맥주 영상" className="home-beer-media" />
        <a className="button home-beer-link" href="/menu/beer/">다이린 맥주 보기 <Icon name="arrow" size={16} /></a>
      </div>
    </section>
    <section className="home-food section-pad">
      <div className="shell">
        <div className="home-food-copy">
          <h2>취향대로 한 잔,<br />입맛대로 한 입.</h2>
          <p>소세지 야끼부터 함박카츠까지, 생맥주에 어울리는 안주를 골라보세요.</p>
        </div>
        <div className="featured-dishes" aria-label="대표 안주">
          {dishes.map(([src, name]) => <a key={src} href={`/menu/new/#food-${src === "grilledfish" ? "toriyaki" : src}`} aria-label={`${name} 메뉴 보기`}><img src={`/images/${src}.webp`} loading="lazy" alt={name} /></a>)}
        </div>
        <a className="button home-food-link" href="/menu/new/">다이린 안주 메뉴 보기 <Icon name="arrow" size={16} /></a>
      </div>
    </section>
    <FranchiseBanner />
    <ConsultationSection background />
  </>;
}
