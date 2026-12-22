// 作戦ルートの計算。強盗先のデータは lib/heists.ts を使う。
import { HEISTS, Heist, ToolId } from "@/lib/heists";

export const CITY_MINUTES = 40; // Looty Bay に1回でいられる時間（入った瞬間から）
export const WARN_MINUTES = 5; // ゲーム内で警告が出はじめる残り時間
export const LOOT_MINUTES = 2; // 滞在時間の初期値に足す、回収の仮の時間

export type Stop = { key: string; id: string; min: number };
export type Plan = {
  stops: Stop[];
  buffer: number; // 移動と売却の予備（分）
  rate: number; // 成功率（%）
  cost: number; // 毎回の費用
  loss: number; // 失敗したときに失う額
  gross: number | null; // 売上の見込み。null ならルートの確定額（下限）を使う
  ready: Record<string, boolean>;
};

export const EMPTY_PLAN: Plan = { stops: [], buffer: 10, rate: 75, cost: 0, loss: 20000, gross: null, ready: {} };

export const READY = ["装備と弾を確認", "売る場所を決めた", "バッグを空けた", "車を逃げる方向に停める", "逃げ道の橋を決めた"];

export const heistById = (id: string) => HEISTS.find((h) => h.id === id);

export function defaultMinutes(h: Heist) {
  return Math.ceil(h.sec / 60) + LOOT_MINUTES;
}

export function addStop(plan: Plan, h: Heist, key: string): Plan {
  return { ...plan, stops: [...plan.stops, { key, id: h.id, min: defaultMinutes(h) }] };
}

export function planTotals(plan: Plan) {
  // データから消えた強盗先が保存されていても落ちないよう、ここで除く
  const stops = plan.stops.flatMap((s) => {
    const h = heistById(s.id);
    return h ? [{ ...s, h }] : [];
  });
  const minutes = stops.reduce((a, s) => a + s.min, 0) + plan.buffer;
  return {
    stops,
    minutes,
    left: CITY_MINUTES - minutes,
    low: stops.reduce((a, s) => a + s.h.low, 0),
    high: stops.reduce((a, s) => a + s.h.high, 0),
    tools: [...new Set(stops.flatMap((s) => s.h.tools))] as ToolId[],
  };
}

export function expected(gross: number, plan: Plan, minutes: number) {
  const p = Math.min(100, Math.max(0, plan.rate)) / 100;
  const perRun = p * gross - plan.cost - (1 - p) * plan.loss;
  const even = gross + plan.loss > 0 ? ((plan.cost + plan.loss) / (gross + plan.loss)) * 100 : null;
  return { perRun, perHour: minutes > 0 ? (perRun / minutes) * 60 : 0, even };
}
