"use client";

import { useEffect, useRef, useState } from "react";
import { KEYS, newId, useStored } from "@/lib/useStored";
import { money } from "@/lib/data";
import { formatJst } from "@/lib/wipe";
import {
  AVG_BAGS,
  BUSHES_PER_TABLE,
  GEAR_INFO,
  GRADES,
  Gear,
  Grade,
  TABLES_PER_ROOM,
  cycleSeconds,
  formatDuration,
} from "@/lib/grow";

type Table = { id: string; name: string; grade: Grade; gear: Gear; startedAt: number | null };

const NO_GEAR: Gear = { fan: false, pump: false, uv: false };

export default function GrowPage() {
  const [tables, setTables] = useStored<Table[]>(KEYS.grow, []);
  const [now, setNow] = useState(() => Date.now());
  const notified = useRef<Set<string>>(new Set());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // 収穫どきになったら通知（ページを開いている間だけ）
  useEffect(() => {
    for (const t of tables) {
      if (!t.startedAt) continue;
      const ready = t.startedAt + cycleSeconds(t.gear) * 1000;
      const key = t.id + ":" + t.startedAt;
      if (now >= ready && !notified.current.has(key)) {
        notified.current.add(key);
        try {
          if (typeof Notification !== "undefined" && Notification.permission === "granted") {
            new Notification("収穫できます", { body: `${t.name} の株が育ちました` });
          }
        } catch {
          // 通知が使えない環境は無視
        }
      }
    }
  }, [now, tables]);

  function update(id: string, patch: Partial<Table>) {
    setTables(tables.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }

  function addTable() {
    if (tables.length >= TABLES_PER_ROOM) return;
    setTables([...tables, { id: newId(), name: `テーブル${tables.length + 1}`, grade: "uncommon", gear: NO_GEAR, startedAt: null }]);
  }

  function askNotify() {
    try {
      if (typeof Notification !== "undefined") Notification.requestPermission();
    } catch {
      // 非対応
    }
  }

  // 1サイクルあたりの売上（袋で売る場合）と1時間あたり
  const perCycle = tables.reduce((a, t) => a + BUSHES_PER_TABLE * AVG_BAGS * GRADES[t.grade].bag, 0);
  const perHour = tables.reduce(
    (a, t) => a + (BUSHES_PER_TABLE * AVG_BAGS * GRADES[t.grade].bag) / (cycleSeconds(t.gear) / 3600),
    0,
  );

  return (
    <>
      <h1>Green House</h1>
      <p className="sub">Grow Table ごとに植えた時刻を記録して、収穫どきを知らせる</p>

      <div className="card">
        <span className="tag y">YIELD</span>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <div className="muted">1時間あたりの売上の目安（袋で売る）</div>
            <div className="big cash">{money(perHour)}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="muted">1サイクル</div>
            <div className="cash">{money(perCycle)}</div>
          </div>
        </div>
        <p className="muted" style={{ marginBottom: 0 }}>
          1株から平均{AVG_BAGS}袋（2〜4袋）、ノトリアティLv1の売値で計算。悪名が高いともっと高く売れます。
        </p>
      </div>

      <div className="cols2">
      {tables.map((t) => {
        const sec = cycleSeconds(t.gear);
        const ready = t.startedAt ? t.startedAt + sec * 1000 : null;
        const left = ready ? (ready - now) / 1000 : null;
        const done = left !== null && left <= 0;
        const progress = left === null ? 0 : Math.min(1, 1 - left / sec);
        const g = GRADES[t.grade];
        return (
          <div className="card" key={t.id}>
            <span className={"tag " + (done ? "y" : "")}>{done ? "READY" : t.startedAt ? "GROWING" : "EMPTY"}</span>
            <div className="row" style={{ justifyContent: "space-between", flexWrap: "nowrap" }}>
              <input
                value={t.name}
                onChange={(e) => update(t.id, { name: e.target.value })}
                style={{ maxWidth: 170, fontWeight: 700 }}
              />
              <select value={t.grade} onChange={(e) => update(t.id, { grade: e.target.value as Grade })} style={{ maxWidth: 150 }}>
                {(Object.keys(GRADES) as Grade[]).map((k) => (
                  <option key={k} value={k}>
                    {GRADES[k].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="row" style={{ margin: "10px 0 6px" }}>
              {GEAR_INFO.map((gi) => (
                <label key={gi.key} className="chip">
                  <input
                    type="checkbox"
                    checked={t.gear[gi.key]}
                    onChange={(e) => update(t.id, { gear: { ...t.gear, [gi.key]: e.target.checked } })}
                  />
                  {gi.name}
                </label>
              ))}
            </div>
            <div className="muted">1サイクル {formatDuration(sec)}</div>

            {t.startedAt ? (
              <>
                <div className={"big " + (done ? "cash" : "")} style={{ marginTop: 8 }}>
                  {done ? "HARVEST!" : formatDuration(left ?? 0)}
                </div>
                <div className="bar" style={{ margin: "6px 0" }}>
                  <div style={{ width: `${progress * 100}%` }} />
                </div>
                <div className="muted">収穫どき：{formatJst(ready as number)}</div>
              </>
            ) : (
              <p className="muted">株を置いたら「植えた」を押してください。</p>
            )}

            <div className="row" style={{ marginTop: 10 }}>
              {t.startedAt ? (
                <button onClick={() => update(t.id, { startedAt: Date.now() })}>{done ? "収穫した" : "今から数え直す"}</button>
              ) : (
                <button onClick={() => update(t.id, { startedAt: Date.now() })}>植えた</button>
              )}
              {t.startedAt && (
                <button className="ghost small" onClick={() => update(t.id, { startedAt: null })}>
                  空にする
                </button>
              )}
              <button className="ghost small" onClick={() => setTables(tables.filter((x) => x.id !== t.id))}>
                削除
              </button>
            </div>
            <p className="muted" style={{ marginBottom: 0 }}>
              6株で 袋なら約{money(BUSHES_PER_TABLE * AVG_BAGS * g.bag)}／株ごと納品なら{money(BUSHES_PER_TABLE * g.mature)}（株は無くなる）
            </p>
          </div>
        );
      })}
      </div>

      <div className="row" style={{ marginBottom: 16 }}>
        <button onClick={addTable} disabled={tables.length >= TABLES_PER_ROOM}>
          ＋ テーブルを追加
        </button>
        <button className="ghost" onClick={askNotify}>
          収穫の通知をオン
        </button>
      </div>
      <p className="muted">通知はこのページを開いているときだけ届きます。収穫しても株は同じレア度でまた育ち始めます。</p>

      <div className="card">
        <span className="tag">GEAR</span>
        <h2>装備と育つ時間</h2>
        <table>
          <thead>
            <tr>
              <th>装備</th>
              <th className="num">購入</th>
              <th className="num">研究</th>
            </tr>
          </thead>
          <tbody>
            {GEAR_INFO.map((g) => (
              <tr key={g.key}>
                <td>
                  {g.name}
                  <div className="muted" style={{ fontSize: 11 }}>
                    {g.note}
                  </div>
                </td>
                <td className="num cash">{money(g.buy)}</td>
                <td className="num">{money(g.research)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted" style={{ marginBottom: 0 }}>
          装備なし1時間 → 3つ全部で30分。装備は Grow Table 1台ごとに付けます。
        </p>
      </div>
    </>
  );
}
