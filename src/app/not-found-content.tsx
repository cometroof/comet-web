"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const copy = {
  en: {
    title: "Page not found",
    body: "The page you are looking for may have moved or no longer exists.",
    home: "BACK TO HOME",
    products: "SEE PRODUCTS",
  },
  id: {
    title: "Halaman tidak ditemukan",
    body: "Halaman yang kamu cari mungkin sudah dipindah atau tidak tersedia lagi.",
    home: "KEMBALI KE BERANDA",
    products: "LIHAT PRODUK",
  },
};

export default function NotFoundContent() {
  // The static _not-found page is prerendered without the real path, so the
  // language is read after mount to avoid a hydration mismatch.
  const [lang, setLang] = useState<"en" | "id">("en");
  useEffect(() => {
    if (/^\/id(\/|$)/.test(window.location.pathname)) setLang("id");
  }, []);
  const t = copy[lang];

  return (
    <div className="outer-wrapper bg-app-light-gray">
      <div className="inner-wrapper min-h-[60vh] flex flex-col items-center justify-center text-center gap-6 py-24">
        <div className="span-inner-red text-heading1">
          4<span>0</span>4
        </div>
        <h1 className="text-heading2">{t.title}</h1>
        <p className="text-body max-w-md">{t.body}</p>
        <div className="flex flex-wrap gap-8 justify-center">
          <Link href={`/${lang}`} className="brand-button inline-block">
            <span className="relative z-[1]">{t.home}</span>
          </Link>
          <Link href={`/${lang}/product`} className="brand-button inline-block">
            <span className="relative z-[1]">{t.products}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
