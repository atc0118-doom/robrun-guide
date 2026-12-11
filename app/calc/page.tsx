"use client";

import { useState } from "react";
import { KEYS, newId, useStored } from "@/lib/useStored";
import { Checked, GOALS, METHODS, money, routeRemaining } from "@/lib/data";
import { EMPTY_WIPE, WipeSettings } from "@/lib/wipe";

type Run = { id: string; at: number; method: string; amount: number; minutes: number };
type Funds = { cash: number; bank: number };

function perHour(amount: number, minutes: number) {
  return minutes > 0 ? (amount / minutes) * 60 : 0;
}

export default function CalcPage() {
  const [funds, setFunds] = useStored<Funds>(KEYS.funds, { cash: 0, bank: 0 });
  const [runs, setRuns] = useStored<Run[]>(KEYS.runs, []);
  const [checked] = useStored<Checked>(KEYS.route, {});
  const [wipe] = useStored<WipeSettings>(KEYS.wipe, EMPTY_WIPE);

  const [goalKey, setGoalKey] = useState("route");
  const [custom, setCustom] = useState(500000);
  const [rateMode, setRateMode] = useState<"log" | "manual">("log");
  const [manualRate, setManualRate] = useState(100000);

  const [method, setMethod] = useState(METHODS[0]);
  const [amount, setAmount] = useState(0);
  const [minutes, setMinutes] = useState(15);

  // 目標金額
  const routeLeft = routeRemaining(checked);
  const goalOptions = [
    { key: "route", label: `解放ルートの残り（${money(routeLeft)}）`, amount: routeLeft },
    ...GOALS.map((g, i) => ({ key: "g" + i, label: `${g.label}（${money(g.amount)}）`, amount: g.amount })),
    { key: "custom", label: "金額を自分で入力", amount: custom },
  ];
  const goal = goalOptions.find((g) => g.key === goalKey) ?? goalOptions[0];
  const have = (funds.cash || 0) + (funds.bank || 0);
  const shortfall = Math.max(0, goal.amount - have);

  // 時給
  const totalAmount = runs.reduce((a, r) => a + r.amount, 0);
  const totalMinutes = runs.reduce((a, r) => a + r.minutes, 0);
  const logRate = perHour(totalAmount, totalMinutes);
  const rate = rateMode === "log" ? logRate : manualRate;
  const hoursNeeded = rate > 0 ? shortfall / rate : Infinity;

  // ワイプまで
  const hoursLeft = wipe.wipeAt ? Math.max(0, (wipe.wipeAt - Date.now()) / 3600000) : null;

  // 方法ごとの集計
  const byMethod = METHODS.map((m) => {
    const rs = runs.filter((r) => r.method === m);
    const a = rs.reduce((x, r) => x + r.amount, 0);
    const min = rs.reduce((x, r) => x + r.minutes, 0);
    return { method: m, count: rs.length, amount: a, rate: perHour(a, min) };
  })
    .filter((x) => x.count > 0)
    .sort((a, b) => b.rate - a.rate);

  function addRun() {
    if (!amount || !minutes) return;
    setRuns([{ id: newId(), at: Date.now(), method, amount, minutes }, ...runs]);
    setAmount(0);
  }

  function clearRuns() {
    if (confirm("稼ぎの記録をすべて消しますか？")) setRuns([]);
  }

  return (
    <>
      <h1>Dirty Money</h1>
      <p className="sub">目標までいくら足りないか、どの稼ぎ方が一番うまいか</p>

      <div className="card">
        <span className="tag y">THE TARGET</span>
        <h2>目標までの計算</h2>
        <div className="grid2">
          <div>
            <label>手元の現金</label>
            <input
              type="number"
              inputMode="numeric"
              value={funds.cash || ""}
              onChange={(e) => setFunds({ ...funds, cash: Number(e.target.value) })}
            />
          </div>
          <div>
            <label>口座のお金</label>
            <input
              type="number"
              inputMode="numeric"
              value={funds.bank || ""}
              onChange={(e) => setFunds({ ...funds, bank: Number(e.target.value) })}
            />
          </div>
        </div>
        <div style={{ marginTop: 8 }}>
          <label>目標</label>
          <select value={goalKey} onChange={(e) => setGoalKey(e.target.value)}>
            {goalOptions.map((g) => (
              <option key={g.key} value={g.key}>
                {g.label}
              </option>
            ))}
          </select>
        </div>
        {goalKey === "custom" && (
          <div style={{ marginTop: 8 }}>
            <label>目標金額</label>
            <input type="number" inputMode="numeric" value={custom} onChange={(e) => setCustom(Number(e.target.value))} />
          </div>
        )}
        <div style={{ marginTop: 8 }}>
          <label>1時間あたりの稼ぎ</label>
          <div className="tabs">
            <button className={rateMode === "log" ? "on" : ""} onClick={() => setRateMode("log")}>
              記録から（{money(logRate)}/時）
            </button>
            <button className={rateMode === "manual" ? "on" : ""} onClick={() => setRateMode("manual")}>
              自分で入力
            </button>
          </div>
          {rateMode === "manual" && (
            <input type="number" inputMode="numeric" value={manualRate} onChange={(e) => setManualRate(Number(e.target.value))} />
          )}
        </div>

        <div style={{ marginTop: 12 }}>
          {shortfall === 0 ? (
            <div className="big cash">PAID OFF</div>
          ) : (
            <>
              <div className="muted">あと</div>
              <div className="big cash">{money(shortfall)}</div>
              <div>
                {rate > 0 ? (
                  <>
                    いまのペースで約 <b className="accent">{hoursNeeded.toFixed(1)}時間</b>
                  </>
                ) : (
                  <span className="muted">稼ぎを記録するか、時給を入力すると時間が出ます</span>
                )}
              </div>
              {hoursLeft !== null && rate > 0 && (
                <div className={hoursNeeded <= hoursLeft ? "ok" : "danger"}>
                  ワイプまで {hoursLeft.toFixed(0)}時間 →{" "}
                  {hoursNeeded <= hoursLeft ? "間に合う" : "このペースだと間に合わない"}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="card">
        <span className="tag">LEDGER</span>
        <h2>稼ぎを記録</h2>
        <p className="muted" style={{ marginTop: 0 }}>
          1回の仕事ごとに記録すると、どの稼ぎ方が時給がいいか分かります。
        </p>
        <div className="grid2">
          <div>
            <label>方法</label>
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              {METHODS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>
          <div>
            <label>かかった時間（分）</label>
            <input type="number" inputMode="numeric" value={minutes || ""} onChange={(e) => setMinutes(Number(e.target.value))} />
          </div>
        </div>
        <div style={{ marginTop: 8 }}>
          <label>稼いだ金額（売却後）</label>
          <input type="number" inputMode="numeric" value={amount || ""} onChange={(e) => setAmount(Number(e.target.value))} />
        </div>
        <div style={{ marginTop: 10 }}>
          <button onClick={addRun}>記録する</button>
        </div>
      </div>

      {byMethod.length > 0 && (
        <div className="card">
          <span className="tag y">BEST HUSTLE</span>
          <h2>稼ぎ方ランキング（時給順）</h2>
          <table>
            <thead>
              <tr>
                <th>方法</th>
                <th className="num">回数</th>
                <th className="num">合計</th>
                <th className="num">時給</th>
              </tr>
            </thead>
            <tbody>
              {byMethod.map((m) => (
                <tr key={m.method}>
                  <td>{m.method}</td>
                  <td className="num">{m.count}</td>
                  <td className="num">{money(m.amount)}</td>
                  <td className="num cash">{money(m.rate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {runs.length > 0 && (
        <div className="card">
          <span className="tag">RECENT JOBS</span>
          <h2>最近の記録</h2>
          <table>
            <tbody>
              {runs.slice(0, 20).map((r) => (
                <tr key={r.id}>
                  <td>{r.method}</td>
                  <td className="num cash">{money(r.amount)}</td>
                  <td className="num">{r.minutes}分</td>
                  <td className="num">
                    <button className="ghost small" onClick={() => setRuns(runs.filter((x) => x.id !== r.id))}>
                      削除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 10 }}>
            <button className="ghost small" onClick={clearRuns}>
              記録をすべて消す
            </button>
          </div>
        </div>
      )}
    </>
  );
}
