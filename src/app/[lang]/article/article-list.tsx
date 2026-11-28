import { notFound } from "next/navigation";
import ArticleItem from "@/components/app/article-item";
import FooterNew from "@/app/footer";
import supabaseClient from "@/supabase/client";
import { ParamsLang } from "../types-general";
import { getPageDictionary } from "../dictionaries";
import { ArticleDictionary } from "@/types/dictionary";
import { cleanHTML } from "../utils/utils";
import PaginationBrand from "@/components/app/pagination-brand";

export const ARTICLES_PER_PAGE = 8;

async function getArticles(page: number = 1) {
  const from = (page - 1) * ARTICLES_PER_PAGE;
  const to = from + ARTICLES_PER_PAGE - 1;

  return (
    await supabaseClient
      .from("articles")
      .select()
      .order("created_at", { ascending: false })
      .is("publish", true)
      .range(from, to)
  ).data;
}

async function getTotalArticles() {
  const { count } = await supabaseClient
    .from("articles")
    .select("id", { count: "exact", head: true })
    .order("created_at", { ascending: false })
    .is("publish", true);
  return count || 0;
}

// Remaining page numbers (2..total) as strings, for generateStaticParams.
export async function getRemainingArticlePages(): Promise<string[]> {
  try {
    const total = await getTotalArticles();
    const totalPages = Math.ceil(total / ARTICLES_PER_PAGE);
    return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) =>
      String(i + 2)
    );
  } catch {
    return [];
  }
}

export default async function ArticleListPage({
  lang,
  page = 1,
}: {
  lang?: ParamsLang["lang"];
  page?: number;
}) {
  const _lang = lang || "en";
  const currentPage = page;

  const [articles, totalArticles] = await Promise.all([
    getArticles(currentPage),
    getTotalArticles(),
  ]);

  const { pageTitle, pageDescription } = (await getPageDictionary(
    _lang,
    "article"
  )) as ArticleDictionary;

  const totalPages = Math.ceil(totalArticles / ARTICLES_PER_PAGE);
  if (currentPage > 1 && currentPage > totalPages) notFound();
  return (
    <>
      <section className="bg-app-black text-app-white h-[240px] lg:h-[360px]  outer-wrapper ">
        <div className="inner-wrapper">
          <h2 className="text-caption">{pageTitle}</h2>
          <div
            className="text-heading1 span-inner-red max-w-[600px] mt-6"
            dangerouslySetInnerHTML={{ __html: cleanHTML(pageDescription) }}
          ></div>
        </div>
      </section>
      <section className="outer-wrapper bg-app-white">
        <div className="inner-wrapper">
          <div className="space-y-8 lg:space-y-12">
            {articles?.map((article) => {
              return (
                <ArticleItem
                  key={`/article/${article.slug}`}
                  article={{
                    created_at: article.created_at,
                    title: article.title,
                    description: `${article.seo_description}`,
                    link: `/article/${article.slug}`,
                    image: article.cover_image!,
                    title_id: article.title_id,
                    description_id: article.seo_description_id,
                  }}
                  lang={_lang}
                />
              );
            })}
          </div>
        </div>
        <div className="inner-wrapper">
          <PaginationBrand currentPage={currentPage} totalPages={totalPages} />
        </div>
      </section>
      <FooterNew />
    </>
  );
}
