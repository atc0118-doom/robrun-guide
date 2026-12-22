"use client";

import Link from "next/link";
import { useState } from "react";
import { Checked, ROUTE, money, stepDone, stepRemaining } from "@/lib/data";
import { HEISTS } from "@/lib/heists";
import { KEYS, useStored } from "@/lib/useStored";
import { DAY_PLAN, EMPTY_WIPE, SERVER_DAYS, WipeSettings, serverDay } from "@/lib/wipe";

type Funds = { cash: number; bank: number };
const JEWELRY = HEISTS.find((h) => h.id === "jewe")!;

// 日数・手持ち・解放済みチェックから「次の一手」を1つ出す
export default function NextMove({ now }: { now: number }) {
  const [checked, setChecked] = useStored<Checked>(KEYS.route, {});
  const [funds, setFunds] = useStored<Funds>(KEYS.funds, { cash: 0, bank: 0 });
  const [wipe] = useStored<WipeSettings>(KEYS.wipe, EMPTY_WIPE);
  const [picked, setPicked] = useState(1);

  const auto = wipe.wipeAt && wipe.wipeAt > now ? serverDay(wipe, now) : null;
  const day = Math.min(SERVER_DAYS, Math.max(1, auto ?? picked));
  const total = (funds.cash || 0) + (funds.bank || 0);
  const step = ROUTE.find((s) => !stepDone(s, checked));
  const cost = step ? stepRemaining(step, checked) : 0;
  const short = Math.max(0, cost - total);
  const runs = Math.ceil(short / JEWELRY.low);

  let title: string;
  let text: string;
  let href = "/route";
  let link = "解放ルートを見る";

  if (day >= 6) {
    title = "新しい研究は買わず、稼ぎに集中";
    text = day === 7 ? "今日でワイプ。研究も設備も消えるので、道具を使い切るつもりで大きな仕事へ。" : "残り2日を切りました。研究はワイプで消えるので、残り時間で元が取れる物だけに。";
    href = "/heists";
    link = "強盗先を選ぶ";
  } else if (!step) {
    title = "ルート完走。次は大仕事";
    text = "解放ルートは全部クリア。美術館の卵や銀行の金塊の準備に入れます。";
    href = "/heists";
    link = "大仕事の手順を見る";
  } else if (cost === 0) {
    title = step.title;
    text = `元手ゼロなら、手ぶらで行ける宝石店が狙い目。1回の確定額は${money(JEWELRY.low)}〜${money(JEWELRY.high)}です。終わったら「できた」を押してください。`;
    href = "/heists";
    link = "強盗先を選ぶ";
  } else if (short === 0) {
    title = `今すぐ：${step.title}`;
    text = `必要なのは${money(cost)}。手持ちで足ります。${step.note}`;
  } else {
    title = `あと${money(short)}で：${step.title}`;
    text =
      runs <= 60
        ? `手ぶらで行ける宝石店なら、確定額の下限で約${runs}回ぶん。最高${money(JEWELRY.find!.value)}の掘り出し物が出れば一気に縮みます。`
        : "店の往復だけでは遠い額です。栽培を回しながら、コレクション箱（1箱$50,000〜）を狙いましょう。";
    href = "/heists";
    link = "強盗先を選ぶ";
  }

  function clear() {
    if (!step) return;
    const next = { ...checked };
    (step.chooseOne ? step.items.slice(0, 1) : step.items).forEach((i) => (next[i.id] = true));
    setChecked(next);
  }

  return (
    <div className="card nextmove">
      <span className="tag r">NEXT MOVE</span>
      <div className="nmtitle">{title}</div>
      <p style={{ margin: "4px 0 10px" }}>{text}</p>
      <div className="row">
        <Link href={href} className="cta">
          {link}
        </Link>
        {step && !step.chooseOne && day < 6 && (
          <button className="ghost" onClick={clear}>
            できた ✓
          </button>
        )}
      </div>
      <div className="grid2" style={{ marginTop: 12 }}>
        <label>
          手持ちの現金（ドル）
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={funds.cash || ""}
            placeholder="0"
            onChange={(e) => setFunds({ ...funds, cash: Math.max(0, Number(e.target.value) || 0) })}
          />
        </label>
        <label>
          サーバー何日目
          {auto ? (
            <input value={`${day}日目（自動）`} readOnly />
          ) : (
            <select value={picked} onChange={(e) => setPicked(Number(e.target.value))}>
              {Array.from({ length: SERVER_DAYS }, (_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}日目
                </option>
              ))}
            </select>
          )}
        </label>
      </div>
      {funds.bank > 0 && (
        <p className="muted" style={{ margin: "6px 0 0" }}>
          <Link href="/calc">金策計算</Link>で入れた口座の{money(funds.bank)}も足して判定しています。
        </p>
      )}
      <p className="muted" style={{ margin: "10px 0 0" }}>
        {day}日目にやること：{DAY_PLAN[day].join("／")}
      </p>
    </div>
  );
}
