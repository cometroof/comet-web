"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LangLink } from "./lang-link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  className?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  className,
}: PaginationProps) {
  const pathname = usePathname();
  const basePath = pathname.replace(/\/page\/\d+$/, "");
  const pageHref = (n: number) =>
    n === 1 ? basePath : `${basePath}/page/${n}`;

  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const showEllipsis = totalPages > 7;

    if (!showEllipsis) {
      // Show all pages if 7 or fewer
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage <= 3) {
        // Near the beginning
        pages.push(2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        // Near the end
        pages.push(
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        // In the middle
        pages.push(
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div
      className={cn("flex items-center justify-center gap-2 mt-12", className)}
    >
      {/* Previous button */}
      {currentPage > 1 ? (
        <LangLink
          href={pageHref(currentPage - 1)}
          className="flex items-center justify-center w-10 h-10 text-app-black border border-gray-300 hover:bg-gray-100 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </LangLink>
      ) : (
        <div className="flex items-center justify-center w-10 h-10 text-gray-300 border border-gray-200 cursor-not-allowed">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </div>
      )}

      {/* Page numbers */}
      {pages.map((page, index) => {
        if (page === "...") {
          return (
            <span
              key={`ellipsis-${index}`}
              className="flex items-center justify-center w-10 h-10 text-gray-400"
            >
              ...
            </span>
          );
        }

        const pageNumber = page as number;
        const isActive = pageNumber === currentPage;

        return (
          <LangLink
            key={pageNumber}
            href={pageHref(pageNumber)}
            className={cn(
              "flex items-center justify-center w-10 h-10 border transition-colors font-medium",
              isActive
                ? "bg-app-red text-app-white border-app-red"
                : "text-app-black border-gray-300 hover:bg-gray-100"
            )}
          >
            {pageNumber}
          </LangLink>
        );
      })}

      {/* Next button */}
      {currentPage < totalPages ? (
        <LangLink
          href={pageHref(currentPage + 1)}
          className="flex items-center justify-center w-10 h-10 text-app-black border border-gray-300 hover:bg-gray-100 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </LangLink>
      ) : (
        <div className="flex items-center justify-center w-10 h-10 text-gray-300 border border-gray-200 cursor-not-allowed">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
