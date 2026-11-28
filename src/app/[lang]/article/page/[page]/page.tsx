import { notFound } from "next/navigation";
import { ParamsLang } from "../../../types-general";
import ArticleListPage, { getRemainingArticlePages } from "../../article-list";

export const revalidate = 7200;

export { generateMetadata } from "../../page";

export async function generateStaticParams() {
  const pages = await getRemainingArticlePages();
  return pages.map((page) => ({ page }));
}

export default async function ArticlePaged({
  params,
}: {
  params: Promise<ParamsLang & { page: string }>;
}) {
  const { lang, page } = await params;
  const pageNumber = /^[1-9]\d*$/.test(page) ? Number(page) : NaN;
  if (!Number.isInteger(pageNumber) || pageNumber < 2) notFound();
  return <ArticleListPage lang={lang} page={pageNumber} />;
}
