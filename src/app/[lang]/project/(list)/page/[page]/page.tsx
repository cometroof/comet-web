import { notFound } from "next/navigation";
import ProjectPage__List, { getRemainingProjectPages } from "../../list";

export const revalidate = 7200;

export { generateMetadata } from "../../page";

export async function generateStaticParams() {
  const pages = await getRemainingProjectPages();
  return pages.map((page) => ({ page }));
}

export default async function ProjectsPaged({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNumber = /^[1-9]\d*$/.test(page) ? Number(page) : NaN;
  if (!Number.isInteger(pageNumber) || pageNumber < 2) notFound();
  return <ProjectPage__List page={pageNumber} />;
}
