// components/Link.tsx
"use client";
import NextLink from "next/link";
import { useParams } from "next/navigation";
import { trackEvent } from "@/lib/gtag";

import { ComponentProps, MouseEvent } from "react";

interface LangLinkProps extends ComponentProps<typeof NextLink> {
  trackingName?: string;
}

export function LangLink({
  href,
  onClick,
  trackingName,
  ...props
}: LangLinkProps) {
  const { lang } = useParams<{ lang: "id" | "en" }>();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    trackEvent("web_comet_event", {
      screen_name: trackingName
        ? `Link: ${trackingName}`
        : `Link: ${href as string}`,
    });
    if (onClick) onClick(e);
  };

  // No lang param (e.g. the root 404): leave the href as is, middleware adds the locale.
  if (
    lang &&
    typeof href === "string" &&
    href.startsWith("/") &&
    !href.startsWith(`/${lang}`)
  ) {
    href = `/${lang}${href}`;
  }

  return (
    <NextLink href={href} {...props} onClick={handleClick} scroll={true} />
  );
}
