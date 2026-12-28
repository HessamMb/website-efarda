"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Locale } from "@/i18n/provider";

export default function CompanyDescription({
  text,
  locale,
  expandLabel,
}: {
  text: string;
  locale: Locale;
  expandLabel?: string;
}) {
  const id = useId();
  const paragraph = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const element = paragraph.current;
    if (!element || expanded) return;

    const observer = new ResizeObserver(() => {
      setOverflows(element.scrollHeight > element.clientHeight + 1);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [expanded, text]);

  return (
    <>
      <p
        id={id}
        ref={paragraph}
        className="company-description"
        data-expanded={expanded}
      >
        {text}
      </p>
      {overflows && (
        <button
          type="button"
          className="company-description-toggle"
          aria-controls={id}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {locale === "fa"
            ? expanded ? "کمتر" : expandLabel ?? "بیشتر"
            : expanded ? "Show less" : "Read more"}
          <ChevronDown size={18} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
