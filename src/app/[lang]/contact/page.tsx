import { getPageDictionary } from "../dictionaries";
import { ParamsLang } from "../types-general";
import FormContact from "./form-contact";
import ContactPage__Locations from "./locations";
import ContactPage__ContactSection from "./contact-section";
import FooterNew from "@/app/footer";
import type { ContactDictionary, CommonDictionary } from "@/types/dictionary";
import { Metadata } from "next";

export const revalidate = 7200;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "id" }>;
}): Promise<Metadata> {
  const { lang = "en" } = await params;
  let title = `Contact - COMET - PT. Comtech Metalindo Terpadu`;
  let description = `Contact us for a consultation about metal roofing. COMET is ready to provide the best roofing solutions for your home or building.`;
  if (lang === "id") {
    title = `Hubungi - COMET - PT. Comtech Metalindo Terpadu`;
    description = `Hubungi kami untuk konsultasi seputar genteng metal. COMET siap memberikan solusi atap terbaik untuk rumah hunian ataupun bangunan Anda.`;
  }
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<ParamsLang>;
}) {
  const { lang = "en" } = await params;
  const contact = (await getPageDictionary(
    lang,
    "contact"
  )) as ContactDictionary;
  const common = (await getPageDictionary(lang, "common")) as CommonDictionary;
  return (
    <>
      <div className="min-h-screen bg-app-white text-app-gray">
        <section className="outer-wrapper">
          <div className="inner-wrapper">
            <div className="text-caption">{contact.contactUs}</div>
            <div className="mt-8">
              <h2 className="w-full max-w-[430px] span-inner-red text-heading1">
                <div>
                  <span>{contact.weHere}</span>
                </div>
                {contact.withUs}
              </h2>
            </div>
            <div className="mt-8 w-full h-px bg-app-gray" />
            <FormContact dictionary={{ contact, common }} />
            <div id="distribution" />
          </div>
        </section>
        <section className="outer-wrapper-x bg-app-light-gray py-10 lg:py-16">
          <div className="inner-wrapper">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              <div className="w-full lg:w-2/5">
                <h2 className="text-heading1">{contact.coverage.heading}</h2>
                <div className="mt-8 flex gap-10 items-center flex-wrap justify-start">
                  <img
                    src="/assets/mitra-10-logo.webp"
                    alt="Mitra 10"
                    title="Mitra 10"
                    width={153}
                    height={70}
                    loading="lazy"
                    decoding="async"
                  />
                  <img
                    src="/assets/csa-logo.webp"
                    alt="CSA"
                    title="CSA"
                    width={148}
                    height={108}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="flex-1">
                <ContactPage__Locations />
              </div>
            </div>
          </div>
        </section>
        <section className="outer-wrapper-x bg-app-black py-10 lg:py-40">
          <div className="inner-wrapper">
            <ContactPage__ContactSection />
          </div>
        </section>
      </div>
      <FooterNew className="bg-app-black" />
    </>
  );
}
