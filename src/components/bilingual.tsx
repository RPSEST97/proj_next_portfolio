"use client";

import { useLanguage } from "@/components/providers/language-provider";

type BilingualProps = {
  en: string;
  th?: string;
  enClassName?: string;
  thClassName?: string;
  as?: "p" | "span" | "h2" | "h3";
};

export function Bilingual({
  en,
  th,
  enClassName,
  thClassName,
  as = "p",
}: BilingualProps) {
  const { showEn, showTh } = useLanguage();
  const Tag = as;

  return (
    <>
      {showEn ? <Tag className={enClassName}>{en}</Tag> : null}
      {th && showTh ? (
        <Tag className={thClassName} lang="th">
          {th}
        </Tag>
      ) : null}
      {!showEn && showTh && !th ? <Tag className={enClassName}>{en}</Tag> : null}
    </>
  );
}
