import supabaseClient from "@/supabase/client";
import { ReactNode } from "react";

async function getCoverData(typeValue: string) {
  return (await supabaseClient.from("cover").select().eq("type", typeValue))
    .data;
}

export default async function DynamicBannerOld({
  children,
  optimized,
  typeValue,
}: {
  children?: ReactNode;
  optimized?: boolean;
  typeValue: string;
}) {
  const coverData = await getCoverData(typeValue);
  // let hSection = "h-[600px]";
  // if (height) hSection = `h-[${height}px]`;
  return coverData?.map((cover) => (
    <div
      key={cover.id}
      className={`
    w-full separator-banner`}
    >
      {/* sticky top-header w-full separator-banner`}> */}
      <div className="size-full relative">
        {cover.image &&
          (optimized ? (
            <img
              src={cover.image}
              alt={`image-${typeValue}`}
              className="absolute inset-0 size-full object-cover"
              loading="eager"
            />
          ) : (
            <img
              src={cover.image}
              alt="banner"
              className="size-full object-cover"
            />
          ))}
        {children}
      </div>
    </div>
  ));
}
