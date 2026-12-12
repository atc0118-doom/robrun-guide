"use client";

import { useEffect, useState } from "react";

export type Sample = { at: number; count: number };

const KEY = "rr.players";
const MAX = 2000; // 端末に残す記録の上限

function load(): Sample[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Sample[]) : [];
  } catch {
    return [];
  }
}

// 同時接続数を5分ごとに取得し、この端末に記録していく
export function usePlayers() {
  const [count, setCount] = useState<number | null>(null);
  const [history, setHistory] = useState<Sample[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    setHistory(load());
    let alive = true;

    async function tick() {
      try {
        const res = await fetch("/api/players");
        const j = (await res.json()) as { count: number | null; at: number };
        if (!alive) return;
        if (j.count === null) {
          setError(true);
          return;
        }
        setError(false);
        setCount(j.count);
        const list = load();
        const last = list[list.length - 1];
        // 同じ値を4分以内に重ねて記録しない
        if (!last || j.at - last.at > 4 * 60 * 1000) {
          list.push({ at: j.at, count: j.count });
          const trimmed = list.slice(-MAX);
          try {
            localStorage.setItem(KEY, JSON.stringify(trimmed));
          } catch {
            // 保存できなくても表示は続ける
          }
          setHistory(trimmed);
        }
      } catch {
        if (alive) setError(true);
      }
    }

    tick();
    const t = setInterval(tick, 5 * 60 * 1000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  return { count, history, error };
}
