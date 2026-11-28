import supabaseClient from "@/supabase/client";
import { ParamsLang } from "../../types-general";
import { notFound } from "next/navigation";
import ProductDetailPage from "./product-detail-page";
import { Metadata } from "next";

interface Props extends ParamsLang {
  slug: string;
}

async function getProductData(slug: string) {
  const res = await supabaseClient
    .from("product")
    .select(
      `*,product_category(*),product_profile(*,product_category(*),product_profile_badges(*,product_badges(id,name,image,order)),product_profile_certificates(*,certificates(*))),product_item(*)`
    )
    .eq("slug", slug)
    .is("deleted_at", null)
    .is("is_under_product", true)
    .single();
  const managed = res.data;
  if (managed?.product_profile) {
    managed.product_profile.forEach((profile) => {
      if (profile.product_profile_certificates) {
        profile.product_profile_certificates.sort((a, b) => {
          const orderA = a.certificates?.order ?? Number.MAX_SAFE_INTEGER;
          const orderB = b.certificates?.order ?? Number.MAX_SAFE_INTEGER;
          return orderA - orderB;
        });
      }
    });
  }
  return managed || null;
}

export async function generateStaticParams() {
  const res = (
    await supabaseClient
      .from("product")
      .select("slug")
      .is("is_under_product", true)
      .is("deleted_at", null)
      .order("order", { ascending: true })
  ).data;
  return res?.map((i) => ({ slug: i.slug })) ?? [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lang: "en" | "id" }>;
}): Promise<Metadata> {
  const { slug, lang = "en" } = await params;
  const { data } = await supabaseClient
    .from("product")
    .select("name,title,title_id,title,meta_desc_en,meta_desc_id")
    .eq("slug", slug)
    .is("deleted_at", null)
    .single();
  if (data) {
    const title = lang === "id" && data.title_id ? data.title_id : data.title;
    const metaTitle = `${data.name} ${title} - COMET - PT. Comtech Metalindo Terpadu`;
    const metaDesc = `${
      lang === "id" && data.meta_desc_id ? data.meta_desc_id : data.meta_desc_en
    }`;
    return {
      title: metaTitle,
      description: metaDesc,
      openGraph: { title: metaTitle, description: metaDesc },
      twitter: { title: metaTitle, description: metaDesc },
    };
  }
  return {};
}

export const revalidate = 7200;

export default async function ProductDetail({
  params,
}: {
  params: Promise<Props>;
}) {
  const { lang, slug } = await params;
  const data = await getProductData(slug);
  if (!data) return notFound();
  return <ProductDetailPage data={data} lang={lang} />;
}
