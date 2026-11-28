import { notFound } from "next/navigation";
import supabaseClient from "@/supabase/client";
import ProjectPage__List, { getRemainingProjectPages } from "../../../../list";

export const revalidate = 7200;

export { generateMetadata } from "../../page";

export async function generateStaticParams() {
  try {
    const { data: categories } = await supabaseClient
      .from("project_categories")
      .select("slug")
      .is("deleted_at", null)
      .order("order");
    const result: { slug: string; page: string }[] = [];
    for (const category of categories ?? []) {
      const pages = await getRemainingProjectPages(category.slug);
      for (const page of pages) result.push({ slug: category.slug, page });
    }
    return result;
  } catch {
    return [];
  }
}

export default async function ProjectCategoryPaged({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const pageNumber = /^[1-9]\d*$/.test(page) ? Number(page) : NaN;
  if (!Number.isInteger(pageNumber) || pageNumber < 2) notFound();
  return <ProjectPage__List category={slug} page={pageNumber} />;
}
