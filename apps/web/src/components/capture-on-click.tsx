"use client";

import { Slot } from "@radix-ui/react-slot";
import { usePostHog } from "posthog-js/react";
import { ComponentProps } from "react";

type Props = ComponentProps<typeof Slot> & {
  event: string;
  properties: Record<string, string>;
};

export default function CaptureOnClick({
  event,
  properties,
  onClick,
  ...props
}: Props) {
  const posthog = usePostHog();

  return (
    <Slot
      {...props}
      onClick={(e) => {
        posthog.capture(event, properties);
        onClick?.(e);
      }}
    />
  );
}
