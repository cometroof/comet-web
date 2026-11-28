import type { Metadata } from "next";
import FooterNew from "./footer";
import NotFoundContent from "./not-found-content";

export const metadata: Metadata = {
  title: "404 - COMET - PT. Comtech Metalindo Terpadu",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <NotFoundContent />
      <FooterNew className="bg-app-light-gray" />
    </>
  );
}
