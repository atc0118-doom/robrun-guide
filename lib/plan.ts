// 作戦ルートの計算。強盗先のデータは lib/heists.ts を使う。
import { BANK_CASH, GOLD, HEISTS, Heist, MINI_PRICE, ToolId } from "@/lib/heists";

export const CITY_MINUTES = 40; // Looty Bay に1回でいられる時間（入った瞬間から）
export const WARN_MINUTES = 5; // ゲーム内で警告が出はじめる残り時間
export const LOOT_MINUTES = 2; // 滞在時間の初期値に足す、回収の仮の時間

export type Stop = { key: string; id: string; min: number };
export type Plan = {
  v: 2;
  stops: Stop[];
  buffer: number; // 移動と売却の予備（分）
  rate: number | null; // 成功率（%）。自分で入れるまで儲けは出さない
  cost: number; // 道具代のほかにかかる費用
  loss: number | null; // 失敗したときに失う額（道具代は別に引く）
  cells: number | null; // 金塊を入れられる空きマス（全員分）
  gross: number | null; // 売上の見込み。null なら持ち帰れる額の下限を使う
  ready: Record<string, boolean>;
};

export const EMPTY_PLAN: Plan = { v: 2, stops: [], buffer: 10, rate: null, cost: 0, loss: null, cells: null, gross: null, ready: {} };

// 前の版で保存された仮の成功率と損失は引き継がない
export function readPlan(saved: Partial<Plan>): Plan {
  return saved.v === 2 ? { ...EMPTY_PLAN, ...saved } : { ...EMPTY_PLAN, stops: saved.stops ?? [], buffer: saved.buffer ?? 10, ready: saved.ready ?? {} };
}

export const READY = ["装備と弾を確認", "売る場所を決めた", "バッグを空けた", "車を逃げる方向に停める", "逃げ道の橋を決めた"];

export const heistById = (id: string) => HEISTS.find((h) => h.id === id);

export function defaultMinutes(h: Heist) {
  return Math.ceil(h.sec / 60) + LOOT_MINUTES;
}

export function addStop(plan: Plan, h: Heist, key: string): Plan {
  return { ...plan, stops: [...plan.stops, { key, id: h.id, min: defaultMinutes(h) }] };
}

// 空きマスに入る金塊の本数（2マスに5本まで）
export function goldBars(cells: number | null) {
  return Math.min(GOLD.bars, Math.floor((cells ?? 0) / GOLD.cells) * GOLD.stack);
}

export function planTotals(plan: Plan) {
  // データから消えた強盗先が保存されていても落ちないよう、ここで除く
  const stops = plan.stops.flatMap((s) => {
    const h = heistById(s.id);
    return h ? [{ ...s, h }] : [];
  });
  const minutes = stops.reduce((a, s) => a + s.min, 0) + plan.buffer;
  const banks = stops.filter((s) => s.h.id === "bank").length;
  const bars = goldBars(plan.cells);
  const leftGold = banks * (GOLD.bars - bars) * GOLD.price; // 持ち帰れない金塊
  const minis = stops.reduce((a, s) => a + (s.h.safes ?? 0), 0);
  const costs = [
    { label: `Mini Drill ${minis}台`, value: minis * MINI_PRICE },
    { label: "銀行の Drill（交換の現金分）", value: banks * BANK_CASH.drill },
    { label: "銀行の IDカード（鍵セット）", value: banks * BANK_CASH.idcard },
  ].filter((c) => c.value > 0);
  return {
    banks,
    bars,
    costs,
    toolCost: costs.reduce((a, c) => a + c.value, 0),
    stops,
    minutes,
    left: CITY_MINUTES - minutes,
    low: stops.reduce((a, s) => a + s.h.low, 0) - leftGold,
    high: stops.reduce((a, s) => a + s.h.high, 0) - leftGold,
    tools: [...new Set(stops.flatMap((s) => s.h.tools))] as ToolId[],
  };
}

export function expected(gross: number, cost: number, rate: number, loss: number, minutes: number) {
  const p = Math.min(100, Math.max(0, rate)) / 100;
  const perRun = p * gross - cost - (1 - p) * loss;
  const even = gross + loss > 0 ? ((cost + loss) / (gross + loss)) * 100 : null;
  return { perRun, perHour: minutes > 0 ? (perRun / minutes) * 60 : 0, even };
}
