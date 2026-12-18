"use client";

import { useEffect, useState } from "react";
import { KEYS, useStored } from "@/lib/useStored";
import {
  DAY_PLAN,
  EMPTY_WIPE,
  REGIONS,
  Region,
  SERVER_DAYS,
  WipeSettings,
  formatJst,
  fromOpenDate,
  fromRemaining,
  liveServers,
  nextOpen,
  serverDay,
  splitRemaining,
} from "@/lib/wipe";

function todayLocal() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export default function TimerPage() {
  const [wipe, setWipe, loaded] = useStored<WipeSettings>(KEYS.wipe, EMPTY_WIPE);
  const [now, setNow] = useState(() => Date.now());
  const [mode, setMode] = useState<"remain" | "open">("remain");
  const [region, setRegion] = useState<Region>("eu");
  const [openDate, setOpenDate] = useState(todayLocal);
  const [rd, setRd] = useState(6);
  const [rh, setRh] = useState(0);
  const [rm, setRm] = useState(0);
  const [editing, setEditing] = useState(false);
  const [listRegion, setListRegion] = useState<Region>("eu");

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const hasWipe = wipe.wipeAt !== null;
  const showForm = loaded && (!hasWipe || editing);

  function save(s: WipeSettings | null) {
    if (!s) return;
    setWipe(s);
    setEditing(false);
  }

  const left = hasWipe ? (wipe.wipeAt as number) - now : 0;
  const r = splitRemaining(left);
  const day = serverDay(wipe, now);
  const over = hasWipe && left <= 0;
  const soon = hasWipe && left > 0 && left < 2 * 3600000;

  return (
    <>
      <h1>Check-out Time</h1>
      <p className="sub">チェックアウト＝サーバーのワイプ（Federal Raid）までの残り時間</p>

      {hasWipe && !editing && (
        <div className={"card raid " + (soon ? "soon" : "")}>
          {soon && <div className="siren" />}
          <span className={"tag " + (soon ? "r" : "y")}>{soon ? "WIPE IMMINENT" : "ROOM " + String(day ?? 0).padStart(3, "0")}</span>
          <div className="label">FEDERAL RAID IN</div>
          {over ? (
            <div className="big danger">RAIDED</div>
          ) : (
            <div className="big">
              {r.d}D {String(r.h).padStart(2, "0")}:{String(r.m).padStart(2, "0")}:{String(r.s).padStart(2, "0")}
            </div>
          )}
          <div className="muted">
            {formatJst(wipe.wipeAt as number)}（日本時間）・{wipe.label}
          </div>
          {day !== null && !over && (
            <div className="days">
              {Array.from({ length: SERVER_DAYS }, (_, i) => i + 1).map((d) => (
                <div key={d} className={d < day ? "past" : d === day ? "now" : d === SERVER_DAYS ? "last" : ""}>
                  <small>DAY</small>
                  {d}
                </div>
              ))}
            </div>
          )}
          <div style={{ marginTop: 12 }}>
            <button className="ghost small" onClick={() => setEditing(true)}>
              サーバーを変更
            </button>
          </div>
        </div>
      )}

      {showForm && (
        <div className="card">
          <span className="tag y">SERVER</span>
          <h2>サーバーを設定</h2>
          <div className="tabs">
            <button className={mode === "remain" ? "on" : ""} onClick={() => setMode("remain")}>
              ゲーム内の残り時間から
            </button>
            <button className={mode === "open" ? "on" : ""} onClick={() => setMode("open")}>
              開いた日から
            </button>
          </div>

          {mode === "remain" ? (
            <>
              <p className="muted">ゲーム内のサーバータイマーを見て入力。いちばん正確です。</p>
              <div className="row" style={{ flexWrap: "nowrap" }}>
                <div>
                  <label>日</label>
                  <input type="number" min={0} max={7} value={rd} onChange={(e) => setRd(Number(e.target.value))} />
                </div>
                <div>
                  <label>時間</label>
                  <input type="number" min={0} max={23} value={rh} onChange={(e) => setRh(Number(e.target.value))} />
                </div>
                <div>
                  <label>分</label>
                  <input type="number" min={0} max={59} value={rm} onChange={(e) => setRm(Number(e.target.value))} />
                </div>
              </div>
              <div style={{ marginTop: 10 }}>
                <button onClick={() => save(fromRemaining(rd || 0, rh || 0, rm || 0))}>この時間で設定</button>
              </div>
            </>
          ) : (
            <>
              <p className="muted">
                ヨーロッパは毎日17:00 UTC（日本時間 翌2:00）、US Eastは毎日20:00 NY時間（日本時間 翌10:00）に新サーバーが開き、7日後にワイプされます。
              </p>
              <div className="grid2">
                <div>
                  <label>地域</label>
                  <select value={region} onChange={(e) => setRegion(e.target.value as Region)}>
                    {(Object.keys(REGIONS) as Region[]).map((k) => (
                      <option key={k} value={k}>
                        {REGIONS[k].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label>開いた日（現地の日付）</label>
                  <input type="date" value={openDate} onChange={(e) => setOpenDate(e.target.value)} />
                </div>
              </div>
              <div style={{ marginTop: 10 }}>
                <button onClick={() => save(fromOpenDate(region, openDate))}>この日で設定</button>
              </div>
            </>
          )}
          {hasWipe && (
            <div style={{ marginTop: 10 }}>
              <button className="ghost small" onClick={() => setEditing(false)}>
                キャンセル
              </button>
            </div>
          )}
        </div>
      )}

      {day !== null && !over && !editing && (
        <div className="card">
          <span className="tag">TODAY'S JOB</span>
          <h2>{day}日目にやること</h2>
          <ul className="todo">
            {(DAY_PLAN[day] ?? []).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="card">
        <span className="tag y">ALL SERVERS</span>
        <h2>各サーバーの残り時間</h2>
        <p className="muted">
          毎日1台ずつ新しいサーバーが開くので、今動いているのは地域ごとに7台。ワイプが近い順です。新しく始めるなら残りが長いサーバー、ワイプ直前に入るのは損です。
        </p>
        <div className="tabs">
          {(Object.keys(REGIONS) as Region[]).map((k) => (
            <button key={k} className={listRegion === k ? "on" : ""} onClick={() => setListRegion(k)}>
              {REGIONS[k].label}
            </button>
          ))}
        </div>
        <table>
          <thead>
            <tr>
              <th>開始</th>
              <th>ワイプ（日本時間）</th>
              <th className="num">残り</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loaded && liveServers(listRegion, now).map((s) => {
              const sr = splitRemaining(s.wipeAt - now);
              const near = s.wipeAt - now < 2 * 3600000;
              const mine = wipe.wipeAt === s.wipeAt;
              return (
                <tr key={s.openAt}>
                  <td>
                    {s.date.slice(5).replace("-", "/")}
                    <br />
                    <small className="muted">{s.day}日目</small>
                  </td>
                  <td>{formatJst(s.wipeAt)}</td>
                  <td className="num" style={near ? { color: "var(--danger)" } : undefined}>
                    {sr.d}日 {String(sr.h).padStart(2, "0")}:{String(sr.m).padStart(2, "0")}
                  </td>
                  <td>
                    {mine ? (
                      <small className="muted">設定中</small>
                    ) : (
                      <button className="ghost small" onClick={() => save(fromOpenDate(listRegion, s.date))}>
                        これにする
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="muted" style={{ marginTop: 10, marginBottom: 0 }}>
          {loaded && <>次の新サーバー：{formatJst(nextOpen(listRegion, now))}（日本時間）。</>}混雑日に臨時で開くサーバーはこの一覧に出ません。自分のサーバーはゲーム内タイマーを優先してください。
        </p>
      </div>

      <div className="card">
        <span className="tag">CONFISCATED</span>
        <h2>ワイプで消えるもの・残るもの</h2>
        <p className="muted" style={{ margin: 0 }}>
          消える：現金、口座のお金、拠点、武器、アイテム、車、研究。
          <br />
          残る：刑期、タトゥー・見た目、バトルパス。レベルや経験値はありません。
          <br />
          ワイプ時刻はコミュニティの計算です。ズレたときはゲーム内タイマーを優先してください。
        </p>
      </div>
    </>
  );
}
