"use client";

import { LinkButton } from "@/components/ui/button";
import { usePostHog } from "posthog-js/react";

export default function PdfLinkButton({
  thesisId,
  href,
}: {
  thesisId: number;
  href: string;
}) {
  const posthog = usePostHog();

  return (
    <LinkButton
      href={href}
      target="_blank"
      size="sm"
      variant="destructive"
      onClick={() =>
        posthog.capture("Downloaded PDF", { "Thesis ID": thesisId })
      }
    >
      <span className="text-xl leading-none -ml-1.5 font-icon icon-pdf" />
      <p className="shrink min-w-0">PDF İndir</p>
    </LinkButton>
  );
}
