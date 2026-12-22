"use client";

import { useEffect, useState } from "react";

// localStorage に保存される state。読み込み前は初期値を使う（SSRのずれ防止）。
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      // 壊れたデータは無視
    }
    setLoaded(true);
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // 保存できない環境（プライベートモード等）は無視
    }
  }, [key, value, loaded]);

  return [value, setValue, loaded] as const;
}

export function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export const KEYS = {
  wipe: "rr.wipe",
  route: "rr.route",
  runs: "rr.runs",
  funds: "rr.funds",
  scout: "rr.scout",
  grow: "rr.grow",
  map: "rr.map",
  mapImage: "rr.mapImage",
  handpins: "rr.handpins",
  collect: "rr.collect",
  tools: "rr.tools",
  plan: "rr.plan",
  raid: "rr.raid",
};
