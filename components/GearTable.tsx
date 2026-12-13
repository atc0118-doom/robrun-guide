import { money } from "@/lib/data";
import { GearRow } from "@/lib/gear";
import { RARITY } from "@/lib/items";

export default function GearTable({ rows, showSell = true }: { rows: GearRow[]; showSell?: boolean }) {
  return (
    <table>
      <tbody>
        {rows.map((g) => (
          <tr key={g.name + g.ja}>
            <td>
              <b>{g.ja}</b> <span className="muted" style={{ fontSize: 11 }}>{g.name}</span>
              <div style={{ fontSize: 12 }}>{g.effect}</div>
              <div style={{ fontSize: 11 }}>
                <span style={{ color: RARITY[g.rarity].color }}>● {RARITY[g.rarity].label}</span>
                <span className="muted">
                  {g.tier === null ? "" : g.tier === 0 ? "・区域不問" : `・区域${"I".repeat(g.tier)}`}
                  {g.req ? `・前提：${g.req}` : ""}
                </span>
              </div>
              {g.note && <div className="muted" style={{ fontSize: 11 }}>{g.note}</div>}
            </td>
            <td className="num" style={{ verticalAlign: "top", fontSize: 12 }}>
              <div className="cash">{g.buy === null ? "買えない" : money(g.buy)}</div>
              {g.research !== null && <div className="muted">研究 {money(g.research)}</div>}
              {showSell && g.sell !== undefined && <div className="muted">売値 {money(g.sell)}</div>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
