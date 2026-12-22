// サイト内検索の元データ。各 lib のデータから自動で作るので、ここに項目を足す必要はない。
import { CARS, OTHER_VEHICLES, CAR_PARTS, WEAPONS } from "@/lib/arsenal";
import { HOUSES } from "@/lib/base";
import { GUIDES, NEWS } from "@/lib/content";
import { money } from "@/lib/data";
import { ARMORS, BAGS, MEDS, PLATES, POUCHES } from "@/lib/gear";
import { BIG_JOBS, HEISTS, TOOLS } from "@/lib/heists";
import { ITEMS } from "@/lib/items";
import { CARGO, COLLECTIONS, COLLECTION_TIERS, ID_CARDS, KEYCARDS, ROOM_KEYS, SAFE_KEYS } from "@/lib/loot";
import { FAQS, TERMS } from "@/lib/reference";

export type Hit = { kind: string; title: string; text: string; value?: string; href: string; key: string };

// 大文字小文字・全角半角・ひらがなカタカナ・空白や記号の違いを無視する
export function norm(s: string) {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s・\-_.,'’()（）/／]/g, "");
}

const hit = (kind: string, title: string, text: string, href: string, value?: string, extra = ""): Hit => ({ kind, title, text, href, value, key: norm(title) + "\n" + norm(text + extra) });

const AREA_JA = { Downtown: "ダウンタウン", "Sunny Beach": "サニービーチ", Palmside: "パームサイド", "Loraine Hills": "ロレーンヒルズ" };

export const INDEX: Hit[] = [
  ...HEISTS.map((h) => hit("強盗先", h.ja, `${h.name}。${h.area}。${h.tools.length ? "道具：" + h.tools.map((t) => TOOLS[t].ja).join("、") : "手ぶらでOK"}`, "/heists", "〜" + money(h.high), (h.tip ?? "") + (h.find?.name ?? "") + AREA_JA[h.area] + (h.tools.includes("mini") ? "ミニドリル" : "") + (h.tools.includes("drill") ? "ドリル" : ""))),
  ...Object.values(TOOLS).map((t) => hit("道具", t.ja, t.how, "/heists", undefined, t.ja.includes("Drill") ? "ドリル ミニドリル" : t.ja.includes("Glass") ? "ガラスカッター" : t.ja === "Jammer" ? "ジャマー" : "")),
  ...BIG_JOBS.map((j) => hit("大仕事", j.ja, j.steps.join("。"), "/heists", j.prize, j.name)),
  ...TERMS.map((t) => hit("用語", `${t.ja}`, `${t.en}。${t.desc}`, "/glossary")),
  ...ITEMS.map((i) => hit("アイテム", i.name, [i.desc, i.note, i.where && `場所：${i.where}`].filter(Boolean).join("。") || i.cat, "/items", money(i.sell), i.cat)),
  ...WEAPONS.map((w) => hit("武器", `${w.name} Mk${w.mk}`, `ダメージ${w.dmg}・毎分${w.rpm}発・弾数${w.mag}。解放条件：${w.req}`, "/weapons", w.buy ? money(w.buy) : undefined, "銃")),
  ...[...ARMORS, ...PLATES, ...BAGS, ...POUCHES, ...MEDS].map((g) => hit("装備", g.name, `${g.ja}。${g.effect}`, "/gear", g.buy ? money(g.buy) : undefined, g.note ?? "")),
  ...CARS.map((c) => hit("車", c.name, `${c.role}。最高${c.kmh}km/h・トランク${c.trunk}・カーゴ${c.cargo}`, "/vehicles", money(c.buy), "車両")),
  ...OTHER_VEHICLES.map((v) => hit("車", v.name, `${v.kind}。${v.price}`, "/vehicles")),
  ...CAR_PARTS.map((p) => hit("車パーツ", p.name, p.effect, "/vehicles", money(p.buy), "改造")),
  ...CARGO.map((c) => hit("カーゴ", c.name, c.note ?? "Smuggler に売る積み荷", "/cargo", money(c.value), "積み荷")),
  ...COLLECTIONS.map((c) => hit("コレクション", c.theme, `${COLLECTION_TIERS[c.tier].label}：${c.items.map((i) => i.name + (i.qty ? `×${i.qty}` : "")).join("、")}`, "/collections")),
  ...[...SAFE_KEYS, ...ROOM_KEYS, ...KEYCARDS].map((k) => hit("鍵", k.place, `${k.district}。開く所：${k.opens}`, "/keys", k.price ? money(k.price) : undefined, "鍵 カード")),
  ...ID_CARDS.map((c) => hit("鍵", c.name, `${c.opens}。交換：${c.cost}`, "/keys", undefined, "IDカード")),
  ...HOUSES.map((h) => hit("家", h.ja, `${h.name}。防御${h.defense}〜${h.maxDefense}`, "/base", money(h.buy))),
  ...FAQS.map((f) => hit("質問", f.q, f.a, f.link?.href ?? "/faq")),
  ...GUIDES.map((g) => hit("ガイド", g.title, g.lead, `/guides/${g.slug}`, undefined, g.sections.map((s) => s.h + (s.p ?? []).join("") + (s.list ?? []).join("")).join(""))),
  ...NEWS.map((n) => hit("更新情報", n.title, n.points.join("。"), "/news", n.date.slice(5).replace("-", "/"))),
];

export function search(q: string) {
  const words = q.split(/[\s　]+/).map(norm).filter(Boolean);
  if (!words.length) return [];
  return INDEX.map((h) => {
    let score = 0;
    const title = h.key.slice(0, h.key.indexOf("\n"));
    for (const w of words) {
      if (!h.key.includes(w)) return { h, score: 0 };
      score += title === w ? 8 : title.startsWith(w) ? 5 : title.includes(w) ? 3 : 1;
    }
    return { h, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.h);
}
