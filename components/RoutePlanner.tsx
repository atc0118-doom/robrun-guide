"use client";

import Link from "next/link";
import { useState } from "react";
import { money, signedMoney as signed } from "@/lib/data";
import { GOLD, HEISTS, HEIST_AREAS, TOOLS, ToolId, netOf, openTime } from "@/lib/heists";
import { CITY_MINUTES, EMPTY_PLAN, LOOT_MINUTES, Plan, READY, addStop, expected, heistById, planTotals, readPlan } from "@/lib/plan";
import { KEYS, newId, useStored } from "@/lib/useStored";

const num = (v: string) => Math.max(0, Number(v) || 0);
const opt = (v: string) => (v === "" ? null : num(v));

export default function RoutePlanner() {
  const [saved, setPlan] = useStored<Plan>(KEYS.plan, EMPTY_PLAN);
  const [have] = useStored<Partial<Record<ToolId, boolean>>>(KEYS.tools, {});
  const [pick, setPick] = useState("jewe");
  const plan = readPlan(saved);
  const t = planTotals(plan);
  const gross = plan.gross ?? t.low;
  const cost = t.toolCost + plan.cost;
  const ev = plan.rate !== null && plan.loss !== null ? expected(gross, cost, plan.rate, plan.loss, t.minutes) : null;
  const shops = [...new Map(t.stops.filter((s) => s.id !== "bank").map((s) => [s.id, s.h])).values()];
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
              {t.banks > 0 ? "持ち帰れる確定額の合計" : "確定額を全部取れたときの合計"}（悪名ボーナスなし）。金庫などから運で出る品物は入っていません
            </p>
            {t.banks > 0 && (
              <div style={{ marginBottom: 12 }}>
                <label htmlFor="cells">金塊に使える空きマス（1回の訪問・全員のバッグとトランクの合計）</label>
                <input id="cells" type="number" inputMode="numeric" min={0} placeholder="例：10" value={plan.cells ?? ""} onChange={(e) => set({ cells: opt(e.target.value) })} />
                <p className={t.bars ? "muted" : "accent"} style={{ margin: "4px 0 0", fontSize: 13 }}>
                  {t.bars
                    ? `金塊 ${t.bars}本 / ${GOLD.bars}本（${money(t.bars * GOLD.price)}）を計算に入れています。2マスに5本まで`
                    : "金塊はまだ0本で計算しています。空きマスを入れると、持てる分だけ足します"}
                </p>
              </div>
            )}
            {t.costs.length > 0 && (
              <table style={{ marginBottom: 12 }}>
                <tbody>
                  {t.costs.map((c) => (
                    <tr key={c.label}>
                      <td>{c.label}</td>
                      <td className="num">−{money(c.value)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td>
                      <b>道具代を引いた残り</b>
                    </td>
                    <td className={"num " + (t.low < t.toolCost ? "danger" : "cash")}>
                      {signed(t.low - t.toolCost)}〜{signed(t.high - t.toolCost)}
                    </td>
                  </tr>
                </tbody>
              </table>
            )}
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

          {shops.length > 0 && (
            <div className="card">
              <span className="tag y">LUCKY FIND</span>
              <h2>掘り出し物が1つ出たら</h2>
              <table>
                <thead>
                  <tr>
                    <th>店</th>
                    <th className="num">出ない回</th>
                    <th className="num">1つ出た回</th>
                  </tr>
                </thead>
                <tbody>
                  {shops.map((h) => {
                    const n = netOf(h);
                    return (
                      <tr key={h.id}>
                        <td>
                          {h.ja}
                          <div className="muted" style={{ fontSize: 12 }}>
                            {h.find ? `${h.find.name ?? "最高額の品"} ${money(h.find.value)}` : "掘り出し物のデータなし"}
                          </div>
                        </td>
                        <td className={"num " + (n.base < 0 ? "danger" : "cash")}>{signed(n.base)}</td>
                        <td className={"num " + (n.lucky === null ? "muted" : n.lucky < 0 ? "danger" : "cash")}>{n.lucky === null ? "—" : signed(n.lucky)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="muted" style={{ margin: "8px 0 0" }}>
                1回の訪問で、確定額の下限から金庫を全部開ける Mini Drill 代を引いた額です。掘り出し物はその店でいちばん高い品で、出る確率はわかっていません。上の合計や下の平均には入れていません。
              </p>
            </div>
          )}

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
                  onChange={(e) => set({ gross: opt(e.target.value) })}
                />
              </div>
              <div>
                <label htmlFor="rate">成功率（%）</label>
                <input id="rate" type="number" inputMode="numeric" min={0} max={100} placeholder="例：60" value={plan.rate ?? ""} onChange={(e) => set({ rate: e.target.value === "" ? null : Math.min(100, num(e.target.value)) })} />
              </div>
              <div>
                <label htmlFor="cost">道具代以外の費用</label>
                <input id="cost" type="number" inputMode="numeric" min={0} value={plan.cost || ""} onChange={(e) => set({ cost: num(e.target.value) })} />
              </div>
              <div>
                <label htmlFor="loss">失敗したら失う額</label>
                <input id="loss" type="number" inputMode="numeric" min={0} placeholder="装備の値段など" value={plan.loss ?? ""} onChange={(e) => set({ loss: opt(e.target.value) })} />
              </div>
            </div>
            {ev === null ? (
              <p className="accent" style={{ margin: "12px 0 0" }}>
                成功率と失う額を入れると、平均の儲けが出ます
              </p>
            ) : (
              <>
                <div className="muted" style={{ marginTop: 12 }}>
                  1回あたりの平均の儲け
                </div>
                <div className={"big " + (ev.perRun < 0 ? "danger" : "cash")}>{signed(ev.perRun)}</div>
                <div>
                  1時間あたり <b className={ev.perHour < 0 ? "danger" : "cash"}>{signed(ev.perHour)}</b>
                </div>
                {ev.even !== null && (
                  <p style={{ margin: "6px 0 0" }}>
                    {ev.even > 100 ? (
                      <span className="danger">この売上だと、毎回成功しても赤字です</span>
                    ) : (
                      <>
                        成功率が <b className="accent">{Math.ceil(ev.even)}%</b> を下回ると赤字
                      </>
                    )}
                  </p>
                )}
              </>
            )}
            <p className="muted" style={{ margin: "8px 0 0" }}>
              売上が空欄なら、上の合計の下限で計算します。運で出る品物も見込むなら、自分の平均を入れてください。道具代{money(t.toolCost)}は自動で引いています（全部の金庫を開ける場合）。{t.banks > 0 && "銀行の Drill と交換に出すカメラなどの価値は含みません。金塊の本数は報告によって差があります。"}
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
