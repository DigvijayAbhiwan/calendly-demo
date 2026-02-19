"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: {
        url: string;
        parentElement: HTMLElement;
        prefill?: Record<string, unknown>;
      }) => void;
    };
  }
}

interface Props {
  schedulingUrl: string;
  onReady?: () => void;
  onError?: () => void;
}

export default function CalendlyInline({
  schedulingUrl,
  onReady,
  onError,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!schedulingUrl || !ref.current) return;
    ref.current.innerHTML = "";

    const init = () => {
      if (!ref.current) return;
      window.Calendly!.initInlineWidget({
        url: schedulingUrl,
        parentElement: ref.current,
      });
      onReady?.();
    };

    if (window.Calendly) {
      init();
    } else {
      let tries = 0;
      const poll = setInterval(() => {
        if (window.Calendly) {
          clearInterval(poll);
          init();
        } else if (++tries > 30) {
          clearInterval(poll);
          onError?.();
        }
      }, 300);
      return () => clearInterval(poll);
    }
  }, [schedulingUrl, onReady, onError]);

  return (
    <div
      ref={ref}
      style={{
        width: "100%",
        height: "800px",
        minHeight: "800px",
      }}
    />
  );
}
