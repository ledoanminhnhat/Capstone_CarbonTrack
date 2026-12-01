"use client";

import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import Input, { type InputProps } from "./Input";
import { useT } from "@/i18n/I18nProvider";

/** Ô mật khẩu có nút hiện / ẩn. */
export default function PasswordInput(props: Omit<InputProps, "type" | "icon" | "iconPosition">) {
  const t = useT();
  const [show, setShow] = useState(false);
  return (
    <Input
      {...props}
      type={show ? "text" : "password"}
      iconPosition="right"
      icon={
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="text-muted hover:text-ink flex items-center"
          aria-label={show ? t("ui.hidePassword") : t("ui.showPassword")}
        >
          {show ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
        </button>
      }
    />
  );
}
