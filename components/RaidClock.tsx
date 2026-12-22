"use client";

import { useEffect, useRef, useState } from "react";
import { CITY_MINUTES, WARN_MINUTES } from "@/lib/plan";
import { KEYS, useStored } from "@/lib/useStored";

// 終了時刻を保存するので、ゲームに切り替えたり再読み込みしたりしてもずれない
export default function RaidClock() {
  const [endAt, setEndAt] = useStored<number | null>(KEYS.raid, null);
  const [now, setNow] = useState(0);
  const last = useRef<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    if (!endAt) return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [endAt]);

  const full = CITY_MINUTES * 60;
  const left = endAt && now ? Math.min(full, Math.max(0, Math.ceil((endAt - now) / 1000))) : full;
  const soon = !!endAt && left <= WARN_MINUTES * 60;

  useEffect(() => {
    const prev = last.current;
    last.current = endAt ? left : null;
    if (!endAt || prev === null) return;
    for (const mark of [WARN_MINUTES * 60, 0]) {
      if (prev > mark && left <= mark) navigator.vibrate?.([300, 150, 300]);
    }
  }, [left, endAt]);

  function start() {
    setNow(Date.now());
    setEndAt(Date.now() + full * 1000);
  }

  return (
    <div className={"card raid" + (soon ? " soon" : "")}>
      <span className="tag r">CITY CLOCK</span>
      {soon && <div className="siren" />}
      <div className="label">TIME LEFT IN THE CITY</div>
      <div className="big">
        {String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}
      </div>
      <p className={soon ? "danger" : "muted"} style={{ margin: "4px 0 10px" }}>
        {!endAt ? "Looty Bay に入った瞬間に押す" : left === 0 ? "時間切れ" : soon ? "橋へ向かって街を出る" : "街を出るまでの残り時間"}
      </p>
      <div className="row" style={{ justifyContent: "center" }}>
        {!endAt ? (
          <button onClick={start}>街に入った</button>
        ) : (
          <>
            <button className="ghost" onClick={() => setEndAt(endAt - 60000)}>
              −1分
            </button>
            <button className="ghost" onClick={() => setEndAt(Math.min(endAt + 60000, Date.now() + full * 1000))}>
              ＋1分
            </button>
            <button className="ghost" onClick={() => setEndAt(null)}>
              街を出た（リセット）
            </button>
          </>
        )}
      </div>
      <p className="muted" style={{ margin: "10px 0 0", fontSize: 12 }}>
        ゲームとは連動しません。押し遅れたら±1分で合わせてください。
      </p>
    </div>
  );
}
