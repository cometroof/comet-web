"use client";

import { LangLink } from "@/components/app/lang-link";
import { usePathname } from "next/navigation";

export default function LinkCategory({
  link,
  name,
  className,
}: {
  link: string;
  name: string;
  className?: string;
}) {
  const path = usePathname().replace(/\/page\/\d+$/, "");

  function isActiveProject(link: string) {
    if (
      link === "/" &&
      path.replace("/en", "").replace("/id", "") === "/project"
    )
      return true;
    if (link === "/") return false;
    return path.includes("/project/category" + link);
  }

  return (
    <LangLink
      href={link === "/" ? "/project" : `/project/category${link}`}
      className={`text-heads hover:underline ${
        isActiveProject(link) ? "text-app-red" : "text-app-gray"
      } uppercase ${className}`}
    >
      {name}
    </LangLink>
  );
}
