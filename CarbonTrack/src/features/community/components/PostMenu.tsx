"use client";

import { useCallback, useRef, useState } from "react";
import { FaEllipsis, FaEyeSlash, FaTrashCan } from "react-icons/fa6";
import { useClickOutside } from "@/hooks/useClickOutside";
import { useT } from "@/i18n/I18nProvider";

/** Menu ••• của bài: xóa bài / ẩn người dùng. */
export default function PostMenu({
  canDelete,
  canHide,
  onDelete,
  onHide,
}: {
  canDelete: boolean;
  canHide: boolean;
  onDelete: () => void;
  onHide: () => void;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close, open);

  if (!canDelete && !canHide) return null;

  const item = "w-full flex items-center gap-2 px-4 py-2 text-left text-[0.9rem]";
  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-9 h-9 rounded-lg flex items-center justify-center text-muted hover:bg-soft"
        aria-label={t("community.moreOptions")}
      >
        <FaEllipsis size={18} />
      </button>
      {open && (
        <div className="absolute right-0 top-10 z-10 bg-surface rounded-xl shadow-card border border-line py-1 w-44">
          {canDelete && (
            <button onClick={() => (close(), onDelete())} className={`${item} text-rose-600 hover:bg-rose-50`}>
              <FaTrashCan size={18} /> {t("community.deletePost")}
            </button>
          )}
          {canHide && (
            <button onClick={() => (close(), onHide())} className={`${item} text-ink hover:bg-subtle`}>
              <FaEyeSlash size={18} /> {t("community.hideUser")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
