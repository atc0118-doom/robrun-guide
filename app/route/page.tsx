"use client";

import { KEYS, useStored } from "@/lib/useStored";
import { Checked, ROUTE, SKIP_EARLY, money, stepDone, stepRemaining } from "@/lib/data";

export default function RoutePage() {
  const [checked, setChecked] = useStored<Checked>(KEYS.route, {});

  const remaining = ROUTE.reduce((a, s) => a + stepRemaining(s, checked), 0);
  const doneSteps = ROUTE.filter((s) => stepDone(s, checked)).length;
  const next = ROUTE.find((s) => !stepDone(s, checked));

  function toggle(id: string) {
    setChecked({ ...checked, [id]: !checked[id] });
  }

  function reset() {
    if (confirm("チェックをすべて外しますか？（新しいサーバー用）")) setChecked({});
  }

  return (
    <>
      <h1>Shipments</h1>
      <p className="sub">Hoboから区画Lv2まで。研究と購入の順番チェックリスト</p>

      <div className="card">
        <span className="tag y">MONEY NEEDED</span>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <div className="muted">残りの必要資金（研究＋購入）</div>
            <div className="big cash">{money(remaining)}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="muted">進み具合</div>
            <div style={{ fontWeight: 700 }}>
              {doneSteps} / {ROUTE.length}
            </div>
          </div>
        </div>
        <div className="bar" style={{ marginTop: 8 }}>
          <div style={{ width: `${(doneSteps / ROUTE.length) * 100}%` }} />
        </div>
        {next && (
          <p className="muted" style={{ marginBottom: 0 }}>
            次：<span className="accent">{next.title}</span>
          </p>
        )}
      </div>

      <div className="cols2">
      {ROUTE.map((step, idx) => {
        const done = stepDone(step, checked);
        return (
          <div className="card" key={step.id} style={done ? { opacity: 0.75 } : undefined}>
            <span className="tag">ROOM {101 + idx}</span>
            {done && <span className="cleared">CLEARED</span>}
            <div className="row" style={{ justifyContent: "space-between", marginBottom: 4 }}>
              <h2 style={{ margin: 0 }}>
                {step.title}
              </h2>
              <span className="pill">{step.when}</span>
            </div>
            <p className="muted" style={{ margin: "0 0 6px" }}>
              {step.note}
            </p>
            {step.items.map((item) => (
              <label key={item.id} className={"check " + (checked[item.id] ? "done" : "")}>
                <input type="checkbox" checked={!!checked[item.id]} onChange={() => toggle(item.id)} />
                <span className="name">{item.name}</span>
                {checked[item.id] && <span className="stamp">UNLOCKED</span>}
                <span className="price">
                  {item.research + item.purchase === 0 ? (
                    "FREE"
                  ) : (
                    <>
                      <span className="r">研究 {money(item.research)}</span>
                      <br />
                      <span className="cash">購入 {money(item.purchase)}</span>
                    </>
                  )}
                </span>
              </label>
            ))}
          </div>
        );
      })}
      </div>

      <div className="card">
        <span className="tag r">SKIP</span>
        <h2>序盤は後回しでいいもの</h2>
        <p className="muted" style={{ margin: 0 }}>
          {SKIP_EARLY.join("、")}
        </p>
        <p className="muted">研究はワイプでリセットされるので、7日間のレンタルと考えて選ぶのがコツです。</p>
      </div>

      <button className="ghost" onClick={reset}>
        新しいサーバー用にリセット
      </button>
    </>
  );
}
