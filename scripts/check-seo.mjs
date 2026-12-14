// npm run build 후 실행해 사이트맵을 실제 정적 페이지와 대조합니다.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { sep } from "node:path";

const read = (path) => readFileSync(`out/${path}`, "utf8");
const origin = "https://www.dairin.co.kr";
const urls = Array.from(read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
const pages = readdirSync("out", { recursive: true })
  .map((file) => file.split(sep).join("/"))
  .filter((file) => /(^|\/)index\.html$/.test(file) && !/^(404|_not-found)\//.test(file));

assert.ok(pages.includes("index.html"), "홈페이지가 없습니다.");
assert.deepEqual(urls.sort(), pages.map((file) => `${origin}/${file.replace(/index\.html$/, "")}`).sort());
assert.ok(read("robots.txt").includes(`Sitemap: ${origin}/sitemap.xml`));

const titles = new Set();
const descriptions = new Set();
for (const file of pages) {
  const head = read(file).split("</head>")[0];
  const url = `${origin}/${file.replace(/index\.html$/, "")}`;
  assert.ok(head.includes(`rel="canonical" href="${url}"`), `잘못된 대표 주소 ${file}`);
  assert.ok(head.includes(`property="og:url" content="${url}"`), `잘못된 og:url ${file}`);
  assert.doesNotMatch(head, /name="robots" content="[^"]*noindex/i, file);

  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = head.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), `제목 누락 또는 중복 ${file}`);
  assert.ok(description && !descriptions.has(description), `설명 누락 또는 중복 ${file}`);
  titles.add(title);
  descriptions.add(description);
}
console.log(`사이트맵과 공개 페이지 ${pages.length}개 검증 완료`);
