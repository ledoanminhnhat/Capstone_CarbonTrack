"use client";

import { useEffect, useState } from "react";
import { useAsync } from "@/hooks/useAsync";
import { useToast } from "@/components/ui/Toast";
import { errorMessage } from "@/utils/error";
import type { UserProfile } from "@/types";
import { getProfile, updateName } from "@/services/user.service";
import { useT } from "@/i18n/I18nProvider";

/** Hồ sơ + đổi tên. */
export function useProfileSettings() {
  const t = useT();
  const toast = useToast();
  const { data: profile, setData: setProfile } = useAsync<UserProfile>(getProfile, []);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) setName(profile.name);
  }, [profile?.name]); // eslint-disable-line react-hooks/exhaustive-deps

  const saveName = async () => {
    if (!name.trim()) {
      setError(t("settings.nameEmpty"));
      return;
    }
    setSaving(true);
    setError("");
    try {
      setProfile(await updateName(name.trim()));
      toast.success(t("settings.nameUpdated"));
    } catch (e) {
      setError(errorMessage(e, t("settings.saveFailed")));
    } finally {
      setSaving(false);
    }
  };

  return { profile, setProfile, name, setName, error, saving, saveName };
}
