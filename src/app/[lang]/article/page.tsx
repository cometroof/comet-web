import { Metadata } from "next";
import { ParamsLang } from "../types-general";
import ArticleListPage from "./article-list";

export const revalidate = 7200;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "id" }>;
}): Promise<Metadata> {
  const { lang = "en" } = await params;
  let description = `Get information about metal roofing and tiles from the experts. COMET offers the best solutions for your residential and commercial building needs.`;
  if (lang === "id") {
    description = `Dapatkan info seputar atap dan genteng metal dari ahlinya. COMET menawarkan solusi terbaik untuk kebutuhan hunian dan bangunan komersil Anda.`;
  }
  return {
    description,
    openGraph: { description },
    twitter: { description },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<ParamsLang>;
}) {
  const { lang } = await params;
  return <ArticleListPage lang={lang} />;
}
