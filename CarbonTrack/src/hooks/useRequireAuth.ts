"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Role } from "@/types";
import { getStoredUser, isLoggedIn } from "@/services/session";
import { getProfile } from "@/services/user.service";

export function useRequireAuth(role?: Role): boolean {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/login");
      return;
    }
    if (role && getStoredUser()?.role !== role) {
      router.replace("/home");
      return;
    }
    setAllowed(true);
    if (!role) getProfile().catch(() => {});
  }, [router, role]);

  return allowed;
}
