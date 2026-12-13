import GearTable from "@/components/GearTable";
import { ARMORS, BAGS, GEAR_NOTES, MEDS, PLATES, POUCHES } from "@/lib/gear";

export const metadata = { title: "装備 | ROB RUN 攻略ツール（非公式）" };

export default function GearPage() {
  return (
    <>
      <h1>The Closet</h1>
      <p className="sub">アーマー、鉄板、バッグ、ポーチ、薬。強盗に持っていく装備のすべて</p>

      <div className="cols2">
        <div className="card">
          <span className="tag y">BODY ARMOR</span>
          <h2>アーマー（5種類）</h2>
          <GearTable rows={ARMORS} />
        </div>
        <div className="card">
          <span className="tag">STEEL PLATES</span>
          <h2>鉄板（アーマーの回復）</h2>
          <GearTable rows={PLATES} />
          <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>
            撃たれて減ったアーマーを、その場で直すための板。予備を何枚か持っていく。
          </p>
        </div>
        <div className="card">
          <span className="tag">SPORTS BAGS</span>
          <h2>バッグ（持てる量）</h2>
          <GearTable rows={BAGS} />
        </div>
        <div className="card">
          <span className="tag">POUCHES</span>
          <h2>ポーチ（すぐ使えるポケット）</h2>
          <GearTable rows={POUCHES} />
        </div>
        <div className="card">
          <span className="tag">MEDS</span>
          <h2>薬（体力の回復）</h2>
          <GearTable rows={MEDS} showSell={false} />
        </div>
        <div className="card">
          <span className="tag r">HOUSE RULES</span>
          <h2>装備のルール</h2>
          <ul className="todo">
            {GEAR_NOTES.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
