"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { errorMessage } from "@/utils/error";
import { tStatic } from "@/i18n/I18nProvider";

export function useAsync<T>(fn: () => Promise<T>, deps: React.DependencyList = [], initial?: T) {
  const [data, setData] = useState<T | undefined>(initial);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const fnRef = useRef(fn);
  fnRef.current = fn;

  const reload = useCallback(async (opts?: { silent?: boolean }) => {
    const silent = !!opts?.silent;
    if (!silent) {
      setLoading(true);
      setError("");
    }
    try {
      setData(await fnRef.current());
    } catch (e) {
      if (!silent) setError(errorMessage(e, tStatic("ui.loadFailed")));
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, setData, loading, error, reload };
}
