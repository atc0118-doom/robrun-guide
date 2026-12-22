"use client";

import Link from "next/link";
import { useState } from "react";
import { money } from "@/lib/data";
import { HEISTS, HEIST_AREAS, TOOLS, ToolId, openTime } from "@/lib/heists";
import { CITY_MINUTES, EMPTY_PLAN, LOOT_MINUTES, Plan, READY, addStop, expected, heistById, planTotals } from "@/lib/plan";
import { KEYS, newId, useStored } from "@/lib/useStored";

const num = (v: string) => Math.max(0, Number(v) || 0);
const signed = (n: number) => (n < 0 ? "−" : "") + money(Math.abs(Math.round(n)));

export default function RoutePlanner() {
  const [saved, setPlan] = useStored<Plan>(KEYS.plan, EMPTY_PLAN);
  const [have] = useStored<Partial<Record<ToolId, boolean>>>(KEYS.tools, {});
  const [pick, setPick] = useState("jewe");
  const plan = { ...EMPTY_PLAN, ...saved };
  const t = planTotals(plan);
  const gross = plan.gross ?? t.low;
  const ev = expected(gross, plan, t.minutes);
  const missing = t.tools.filter((x) => !have[x]);

  const set = (p: Partial<Plan>) => setPlan({ ...plan, ...p });
  const stops = t.stops.map(({ h, ...s }) => s);

  function move(i: number, d: number) {
    const next = [...stops];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    set({ stops: next });
  }

  function add() {
    const h = heistById(pick);
    if (h) setPlan(addStop(plan, h, newId()));
  }

  return (
    <>
      <div className="card">
        <span className="tag y">THE ROUTE</span>
        <h2>回る順番</h2>
        <label htmlFor="pick">強盗先</label>
        <div className="row" style={{ flexWrap: "nowrap" }}>
          <select id="pick" value={pick} onChange={(e) => setPick(e.target.value)} style={{ minWidth: 0 }}>
            {HEIST_AREAS.map((a) => (
              <optgroup key={a} label={a}>
                {HEISTS.filter((h) => h.area === a).map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.ja}（{money(h.low)}〜）
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <button onClick={add} style={{ flex: "none" }}>
            追加
          </button>
        </div>

        {t.stops.length === 0 ? (
          <p className="muted">
            まだ何もありません。<Link href="/heists">強盗先一覧</Link>で道具や儲けを比べながら追加することもできます。
          </p>
        ) : (
          <ol className="steps" style={{ marginTop: 12 }}>
            {t.stops.map((s, i) => {
              const miss = s.h.tools.filter((x) => !have[x]);
              return (
                <li key={s.key}>
                  <b>{s.h.ja}</b>
                  <div className="muted">
                    {s.h.area}・<span className="cash">{money(s.h.low)}〜{money(s.h.high)}</span>・鍵開け{openTime(s.h.sec)}
                  </div>
                  {miss.length > 0 && <div className="accent" style={{ fontSize: 12 }}>足りない：{miss.map((x) => TOOLS[x].ja).join("、")}</div>}
                  <div className="row" style={{ marginTop: 6 }}>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      aria-label={`${s.h.ja}の滞在時間（分）`}
                      value={s.min || ""}
                      onChange={(e) => set({ stops: stops.map((x) => (x.key === s.key ? { ...x, min: num(e.target.value) } : x)) })}
                      style={{ width: 64 }}
                    />
                    <span className="muted">分</span>
                    <button className="ghost" aria-label="前へ" disabled={i === 0} onClick={() => move(i, -1)}>
                      ↑
                    </button>
                    <button className="ghost" aria-label="後ろへ" disabled={i === t.stops.length - 1} onClick={() => move(i, 1)}>
                      ↓
                    </button>
                    <button className="ghost" onClick={() => set({ stops: stops.filter((x) => x.key !== s.key) })}>
                      削除
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        <div style={{ marginTop: 10 }}>
          <label htmlFor="buffer">移動と売却の予備（分）</label>
          <input id="buffer" type="number" inputMode="numeric" min={0} value={plan.buffer || ""} onChange={(e) => set({ buffer: num(e.target.value) })} />
        </div>
        <p className="muted" style={{ marginBottom: 0 }}>
          滞在時間の初期値は、鍵を開ける時間＋回収{LOOT_MINUTES}分の仮置きです。自分の速さに直してください。荒らされた建物は3分ほど（銀行は4分）で品が戻るので、同じ所を2回入れてもかまいません。
        </p>
      </div>

      {t.stops.length > 0 && (
        <>
          <div className="card">
            <span className="tag">THE TAKE</span>
            <h2>この作戦の合計</h2>
            <div className="bigprize">
              {money(t.low)}〜{money(t.high)}
            </div>
            <p className="muted" style={{ marginTop: 0 }}>
              確定額を全部取れたときの合計（悪名ボーナスなし）
            </p>
            <div className="bar">
              <div style={{ width: `${Math.min(100, (t.minutes / CITY_MINUTES) * 100)}%`, ...(t.left < 0 ? { background: "var(--danger)" } : {}) }} />
            </div>
            <p className={t.left < 0 ? "danger" : "ok"} style={{ margin: "6px 0" }}>
              {t.minutes}分 / {CITY_MINUTES}分　{t.left < 0 ? `${-t.left}分オーバー。1か所減らすか、時間を見直す` : `あと${t.left}分の余裕`}
            </p>
            {t.tools.length > 0 && (
              <p style={{ margin: 0 }}>
                {missing.length ? <span className="accent">用意する道具：{missing.map((x) => TOOLS[x].ja).join("、")}</span> : <span className="ok">道具はそろっています</span>}
                <span className="muted">（持っている道具は<Link href="/heists">強盗先</Link>で設定。鍵とカードは建物ごとに別）</span>
              </p>
            )}
            <button className="ghost" style={{ marginTop: 12 }} onClick={() => confirm("作戦ルートを空にしますか？") && set({ stops: [], ready: {} })}>
              ルートを空にする
            </button>
          </div>

          <div className="card">
            <span className="tag r">RISK</span>
            <h2>危険に見合うか</h2>
            <div className="grid2">
              <div>
                <label htmlFor="gross">成功したときの売上</label>
                <input
                  id="gross"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder={String(t.low)}
                  value={plan.gross ?? ""}
                  onChange={(e) => set({ gross: e.target.value === "" ? null : num(e.target.value) })}
                />
              </div>
              <div>
                <label htmlFor="rate">成功率（%）</label>
                <input id="rate" type="number" inputMode="numeric" min={0} max={100} value={plan.rate || ""} onChange={(e) => set({ rate: Math.min(100, num(e.target.value)) })} />
              </div>
              <div>
                <label htmlFor="cost">毎回の費用</label>
                <input id="cost" type="number" inputMode="numeric" min={0} value={plan.cost || ""} onChange={(e) => set({ cost: num(e.target.value) })} />
              </div>
              <div>
                <label htmlFor="loss">失敗したら失う額</label>
                <input id="loss" type="number" inputMode="numeric" min={0} value={plan.loss || ""} onChange={(e) => set({ loss: num(e.target.value) })} />
              </div>
            </div>
            <div className="muted" style={{ marginTop: 12 }}>
              1回あたりの平均の儲け
            </div>
            <div className={"big " + (ev.perRun < 0 ? "danger" : "cash")}>{signed(ev.perRun)}</div>
            <div>
              1時間あたり <b className={ev.perHour < 0 ? "danger" : "cash"}>{signed(ev.perHour)}</b>
            </div>
            {ev.even !== null && (
              <p style={{ margin: "6px 0 0" }}>
                {ev.even > 100 ? <span className="danger">毎回成功しても赤字です</span> : <>成功率が <b className="accent">{Math.ceil(ev.even)}%</b> を下回ると赤字</>}
              </p>
            )}
            <p className="muted" style={{ margin: "8px 0 0" }}>
              売上が空欄なら、ルートの確定額の下限で計算します。成功率と失う額の初期値は仮の数字なので、自分の実績に直してください。
            </p>
          </div>

          <div className="card">
            <span className="tag">READY?</span>
            <h2>出発前の確認</h2>
            {READY.map((r) => (
              <label key={r} className={"check" + (plan.ready[r] ? " done" : "")} style={{ fontSize: 14 }}>
                <input type="checkbox" checked={!!plan.ready[r]} onChange={() => set({ ready: { ...plan.ready, [r]: !plan.ready[r] } })} />
                <span className="name">{r}</span>
              </label>
            ))}
            <button className="ghost" style={{ marginTop: 10 }} onClick={() => set({ ready: {} })}>
              チェックを外す
            </button>
          </div>
        </>
      )}
    </>
  );
}
