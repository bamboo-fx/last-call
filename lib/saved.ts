"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "lastcall.saved";

export function useSavedEvents() {
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const [savedAmount, setSavedAmount] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { ids: number[]; amount: number };
        setSaved(new Set(parsed.ids));
        setSavedAmount(parsed.amount ?? 0);
      }
    } catch {}
  }, []);

  const persist = useCallback((ids: Set<number>, amount: number) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ids: [...ids], amount }));
    } catch {}
  }, []);

  const save = useCallback(
    (id: number, dollarsSaved: number) => {
      setSaved((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        const amount = savedAmount + dollarsSaved;
        setSavedAmount(amount);
        persist(next, amount);
        return next;
      });
    },
    [savedAmount, persist]
  );

  const unsave = useCallback(
    (id: number, dollarsSaved: number) => {
      setSaved((prev) => {
        if (!prev.has(id)) return prev;
        const next = new Set(prev);
        next.delete(id);
        const amount = Math.max(0, savedAmount - dollarsSaved);
        setSavedAmount(amount);
        persist(next, amount);
        return next;
      });
    },
    [savedAmount, persist]
  );

  return { saved, savedAmount, save, unsave };
}
