"use client";

import { FaMagnifyingGlass } from "react-icons/fa6";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import type { RoleFilter } from "../types";
import { useT } from "@/i18n/I18nProvider";


export default function UserFilterBar({
  search,
  onSearch,
  role,
  onRole,
  shown,
  total,
}: {
  search: string;
  onSearch: (v: string) => void;
  role: RoleFilter;
  onRole: (r: RoleFilter) => void;
  shown: number;
  total: number;
}) {
  const t = useT();
  const ROLE_FILTER_OPTIONS = [
    { label: t("admin.allRoles"), value: "ALL" },
    { label: t("admin.users"), value: "USER" },
    { label: t("admin.adminsFilter"), value: "ADMIN" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">
      <div className="w-full md:w-[300px]">
        <Input
          type="text"
          placeholder={t("admin.search")}
          icon={<FaMagnifyingGlass size={16} />}
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <div className="w-[160px]">
        <Select value={role} onChange={(v) => onRole(v as RoleFilter)} options={ROLE_FILTER_OPTIONS} />
      </div>
      <span className="ml-auto text-muted text-[0.85rem]">
        {t("admin.showing", { shown, total })}
      </span>
    </div>
  );
}
