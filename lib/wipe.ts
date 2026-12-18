// サーバーのワイプ時刻の計算。
// ルール（コミュニティ調べ）：サーバーは開いてから7日でワイプ。
// ヨーロッパは毎日 17:00 UTC、US East は毎日 20:00（ニューヨーク時間）に新サーバーが開く。

export type Region = "eu" | "use";

export const REGIONS: Record<Region, { label: string; tz: string; hour: number }> = {
  eu: { label: "ヨーロッパ", tz: "UTC", hour: 17 },
  use: { label: "US East", tz: "America/New_York", hour: 20 },
};

export const DAY_MS = 24 * 60 * 60 * 1000;
export const SERVER_DAYS = 7;

export type WipeSettings = {
  openAt: number | null;
  wipeAt: number | null;
  label: string;
};

export const EMPTY_WIPE: WipeSettings = { openAt: null, wipeAt: null, label: "" };

function tzOffsetMs(tz: string, ts: number) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(ts));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour") % 24, get("minute"), get("second"));
  return asUtc - ts;
}

// あるタイムゾーンの「y-m-d h:00」を UTC のミリ秒に直す
export function zonedToUtc(y: number, m: number, d: number, h: number, tz: string) {
  const guess = Date.UTC(y, m - 1, d, h);
  let off = tzOffsetMs(tz, guess);
  off = tzOffsetMs(tz, guess - off);
  return guess - off;
}

// 開いた日（現地の日付 "YYYY-MM-DD"）からワイプ時刻を出す
export function fromOpenDate(region: Region, date: string): WipeSettings | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return null;
  const r = REGIONS[region];
  const openAt = zonedToUtc(Number(m[1]), Number(m[2]), Number(m[3]), r.hour, r.tz);
  return { openAt, wipeAt: openAt + SERVER_DAYS * DAY_MS, label: `${r.label} ${date}開始` };
}

// ゲーム内タイマーの残り時間からワイプ時刻を出す
export function fromRemaining(days: number, hours: number, minutes: number, now = Date.now()): WipeSettings {
  const wipeAt = now + days * DAY_MS + hours * 3600000 + minutes * 60000;
  return { openAt: wipeAt - SERVER_DAYS * DAY_MS, wipeAt, label: "ゲーム内タイマーから設定" };
}

export function serverDay(s: WipeSettings, now = Date.now()) {
  if (!s.openAt) return null;
  const d = Math.floor((now - s.openAt) / DAY_MS) + 1;
  return Math.min(Math.max(d, 1), SERVER_DAYS);
}

export function splitRemaining(ms: number) {
  const t = Math.max(0, ms);
  return {
    d: Math.floor(t / DAY_MS),
    h: Math.floor((t % DAY_MS) / 3600000),
    m: Math.floor((t % 3600000) / 60000),
    s: Math.floor((t % 60000) / 1000),
  };
}

export function formatJst(ts: number) {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ts));
}

// 日ごとのやること
export const DAY_PLAN: Record<number, string[]> = {
  1: ["銀行口座を開く（私服で）", "小さな強盗で元手を作り、区画Lv1を借りる", "Grow Roomの準備を始める"],
  2: ["Grow Room＋Grow Tableを稼働", "作業台を1つ選んで設置", "稼いだ現金はすぐ洗浄して口座へ"],
  3: ["稼ぎの設備が全部回っていれば区画Lv2を検討", "ヒューズで稼ぎ頭の建物を守る"],
  4: ["稼ぎを回し続ける", "防御値と警報をチェック"],
  5: ["稼ぎを回し続ける", "大きな仕事は出口が確かな時だけ"],
  6: ["研究はワイプで消えるので、残り日数で元が取れるものだけ買う"],
  7: [
    "ワイプ約2時間前にDiscordで通知が来る",
    "ワイプ時の所持品・お金は没収されて刑期に換算（引き継がれるのは刑期・見た目など）",
  ],
};

// その地域で次に新しいサーバーが開く時刻（毎日決まった時刻に開く）
export function nextOpen(region: Region, now = Date.now()) {
  const r = REGIONS[region];
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: r.tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(now));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  let t = zonedToUtc(get("year"), get("month"), get("day"), r.hour, r.tz);
  if (t <= now) {
    const d = new Date(Date.UTC(get("year"), get("month") - 1, get("day") + 1));
    t = zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), r.hour, r.tz);
  }
  return t;
}

// 今その地域で動いているサーバー（毎日1台ずつ開く前提で、直近7日ぶん）。ワイプが近い順。
// 混雑日に臨時で開くサーバーは含まれない。
export type LiveServer = { openAt: number; wipeAt: number; day: number; date: string };

export function liveServers(region: Region, now = Date.now()): LiveServer[] {
  const r = REGIONS[region];
  const latest = nextOpen(region, now) - DAY_MS; // いちばん最近に開いたサーバー
  const list: LiveServer[] = [];
  for (let i = SERVER_DAYS - 1; i >= 0; i--) {
    const openAt = latest - i * DAY_MS;
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: r.tz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(openAt + 3600000)); // 夏時間のずれで日付が変わらないよう1時間足して見る
    list.push({
      openAt,
      wipeAt: openAt + SERVER_DAYS * DAY_MS,
      day: Math.min(Math.floor((now - openAt) / DAY_MS) + 1, SERVER_DAYS),
      date: parts,
    });
  }
  return list;
}
