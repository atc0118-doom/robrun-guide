"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import { money, signedMoney } from "@/lib/data";
import { HEISTS, HEIST_AREAS, Heist, TOOLS, ToolId, missingTools, netOf, openTime } from "@/lib/heists";
import { FENCE_BONUS } from "@/lib/items";
import { EMPTY_PLAN, Plan, addStop, readPlan } from "@/lib/plan";
import { KEYS, newId, useStored } from "@/lib/useStored";

type Sort = "fixed" | "find" | "time";

export default function HeistPlanner() {
  const [have, setHave] = useStored<Partial<Record<ToolId, boolean>>>(KEYS.tools, {});
  const [saved, setPlan] = useStored<Plan>(KEYS.plan, EMPTY_PLAN);
  const plan = readPlan(saved);
  const [area, setArea] = useState("all");
  const [ready, setReady] = useState(false);
  const [sort, setSort] = useState<Sort>("fixed");
  const [lv, setLv] = useState(1);
  const [open, setOpen] = useState<string | null>(null);

  const findAt = (h: Heist) => Math.round((h.find?.value ?? 0) * (1 + FENCE_BONUS[lv - 1]));
  const list = HEISTS.filter((h) => (area === "all" || h.area === area) && (!ready || missingTools(h, have).length === 0)).sort((a, b) =>
    sort === "fixed" ? b.high - a.high : sort === "find" ? findAt(b) - findAt(a) : a.sec - b.sec || b.high - a.high,
  );

  return (
    <>
      <div className="card">
        <span className="tag y">YOUR TOOLS</span>
        <h2>持っている道具</h2>
        <div className="row">
          {(Object.keys(TOOLS) as ToolId[]).map((t) => (
            <label key={t} className="chip">
              <input type="checkbox" checked={!!have[t]} onChange={() => setHave({ ...have, [t]: !have[t] })} />
              {TOOLS[t].ja}
            </label>
          ))}
        </div>
        <div className="grid2" style={{ marginTop: 12 }}>
          <label>
            地区
            <select value={area} onChange={(e) => setArea(e.target.value)}>
              <option value="all">すべて</option>
              {HEIST_AREAS.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>
          <label>
            悪名レベル
            <select value={lv} onChange={(e) => setLv(Number(e.target.value))}>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  Lv{n}（+{Math.round(FENCE_BONUS[n - 1] * 100)}%）
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="chip" style={{ marginTop: 10 }}>
          <input type="checkbox" checked={ready} onChange={() => setReady(!ready)} />
          今の道具で全部開けられる所だけ
        </label>
      </div>

      <div className="tabs" style={{ marginBottom: 20 }}>
        {(
          [
            ["fixed", "確定額順"],
            ["find", "掘り出し物順"],
            ["time", "早く開く順"],
          ] as [Sort, string][]
        ).map(([k, label]) => (
          <button key={k} className={sort === k ? "on" : ""} onClick={() => setSort(k)}>
            {label}
          </button>
        ))}
      </div>

      <div className="card">
        <span className="tag">{list.length} TARGETS</span>
        <table>
          <tbody>
            {list.map((h) => {
              const miss = missingTools(h, have);
              const on = open === h.id;
              return (
                <Fragment key={h.id}>
                  <tr>
                    <td style={{ padding: 0 }} colSpan={2}>
                      <button className="heistrow" aria-expanded={on} onClick={() => setOpen(on ? null : h.id)}>
                        <span>
                          <b>{h.ja}</b>
                          <small>
                            {h.area}・{openTime(h.sec)}
                          </small>
                          <small className={miss.length ? "accent" : "ok"}>
                            {miss.length === 0 ? (h.tools.length ? "全部開けられる" : "手ぶらでOK") : `足りない：${miss.map((t) => TOOLS[t].ja).join("、")}`}
                          </small>
                        </span>
                        <span className="cash">
                          {sort === "find" ? (h.find ? money(findAt(h)) : "—") : money(h.high)}
                          <small className="muted">{on ? "▲" : "▼"} {sort === "find" ? "掘り出し物" : "確定額の上限"}</small>
                        </span>
                      </button>
                    </td>
                  </tr>
                  {on && (
                    <tr className="itemdetail">
                      <td colSpan={2}>
                        <p className="muted" style={{ margin: "0 0 6px" }}>
                          {h.name}
                        </p>
                        {h.tip && <p style={{ margin: "0 0 8px" }}>{h.tip}</p>}
                        <div className="detailgrid">
                          <div>
                            <span>確定額（全部開けた場合）</span>
                            <b className="cash">
                              {money(h.low)}〜{money(h.high)}
                            </b>
                          </div>
                          <div>
                            <span>いちばんの掘り出し物（悪名Lv{lv}）</span>
                            <b>{h.find ? `${h.find.name ? h.find.name + " " : ""}${money(findAt(h))}` : "—"}</b>
                          </div>
                          <div>
                            <span>漁れる場所</span>
                            <b>{h.spots}か所</b>
                          </div>
                          <div>
                            <span>カメラ</span>
                            <b>{h.cams ? `${h.cams}台以上` : "報告なし"}</b>
                          </div>
                        </div>
                        {!!h.safes && netOf(h).lucky !== null && (
                          <p className="muted" style={{ margin: "8px 0 0" }}>
                            Mini Drill {h.safes}台の代金を引くと、掘り出し物なしで
                            <b className={netOf(h).base < 0 ? "danger" : "cash"}>{signedMoney(netOf(h).base)}</b>、いちばんの品が1つ出れば
                            <b className={netOf(h).lucky! < 0 ? "danger" : "cash"}>{signedMoney(netOf(h).lucky!)}</b>（悪名ボーナスなし）
                          </p>
                        )}
                        {h.tools.length > 0 && (
                          <ul className="plain" style={{ marginTop: 8, fontSize: 13 }}>
                            {h.tools.map((t) => (
                              <li key={t}>
                                <b>{TOOLS[t].ja}{t === "mini" && h.safes ? ` ×${h.safes}台` : ""}</b>：{TOOLS[t].how}
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="row" style={{ marginTop: 10 }}>
                          <button className="ghost" onClick={() => setPlan(addStop(plan, h, newId()))}>
                            ＋ 作戦に追加
                          </button>
                          {plan.stops.some((s) => s.id === h.id) && (
                            <Link href="/plan">作戦ルートを見る（{plan.stops.length}か所）→</Link>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
        {list.length === 0 && <p className="muted">この条件に合う強盗先はありません。地区を「すべて」にするか、道具の絞り込みを外してください。</p>}
      </div>
      <p className="muted">
        確定額は、必ず置いてある現金と品物の合計です（悪名ボーナスなし）。時間は鍵や金庫を開ける時間だけで、移動と回収は含みません。どの鍵がどこを開けるかは<Link href="/keys">鍵とカード</Link>へ。
      </p>
    </>
  );
}
