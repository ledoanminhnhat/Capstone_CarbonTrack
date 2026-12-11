import { tStatic } from "@/i18n/I18nProvider";
import React from "react";

export default function EmptyState({
  icon,
  children,
  action,
  dashed = false,
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
  dashed?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl p-8 text-center text-muted text-[0.9rem] flex flex-col items-center gap-3 ${
        dashed ? "bg-surface/60 border border-dashed border-line-strong" : "bg-surface shadow-card"
      }`}
    >
      {icon && (
        <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center text-4xl">{icon}</div>
      )}
      <div>{children}</div>
      {action}
    </div>
  );
}

export function Loading({ text }: { text?: string }) {
  return <p className="text-muted text-center py-10 m-0">{text ?? tStatic("common.loading")}</p>;
}
