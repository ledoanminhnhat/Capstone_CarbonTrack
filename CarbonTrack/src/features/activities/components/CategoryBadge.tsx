"use client";

import Badge from "@/components/ui/Badge";
import { useI18n } from "@/i18n/I18nProvider";
import { categoryTextColor } from "@/constants/categories";
import CategoryIcon from "./CategoryIcon";

/** Badge phân loại theo màu của category, kèm icon Font Awesome. */
export default function CategoryBadge({ category }: { category: string }) {
  const { tDyn } = useI18n();
  return (
    <Badge color={categoryTextColor(category)} size="sm" icon={<CategoryIcon value={category} size={11} />}>
      {tDyn(`category.${category}`, category)}
    </Badge>
  );
}
