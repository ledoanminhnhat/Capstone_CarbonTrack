"use client";

import { useT } from "@/i18n/I18nProvider";
import { FaAngleLeft, FaAngleRight, FaAnglesLeft, FaAnglesRight } from "react-icons/fa6";
interface PaginationProps {
  page: number;
  totalPages: number;
  from: number;
  to: number;
  total: number;
  first: () => void;
  prev: () => void;
  next: () => void;
  last: () => void;
}

/** Thanh phân trang; nhận thẳng kết quả của usePagination. */
export default function Pagination({ page, totalPages, from, to, total, first, prev, next, last }: PaginationProps) {
  const t = useT();
  const btn = (disabled: boolean) =>
    `w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
      disabled ? "text-muted/50 pointer-events-none" : "text-ink hover:bg-brand-50 hover:text-brand-600"
    }`;
  const atStart = page === 1;
  const atEnd = page === totalPages;

  return (
    <div className="flex justify-between items-center mt-6 pt-4 border-t border-line text-muted text-[0.85rem]">
      <span>{total === 0 ? t("ui.noResults") : t("ui.range", { from, to, total })}</span>
      <div className="flex items-center gap-1">
        <button className={btn(atStart)} onClick={first} aria-label={t("ui.firstPage")}>
          <FaAnglesLeft size={13} />
        </button>
        <button className={btn(atStart)} onClick={prev} aria-label={t("ui.prevPage")}>
          <FaAngleLeft size={13} />
        </button>
        <span className="px-2 text-ink font-semibold">
          {page} / {totalPages}
        </span>
        <button className={btn(atEnd)} onClick={next} aria-label={t("ui.nextPage")}>
          <FaAngleRight size={13} />
        </button>
        <button className={btn(atEnd)} onClick={last} aria-label={t("ui.lastPage")}>
          <FaAnglesRight size={13} />
        </button>
      </div>
    </div>
  );
}
