"use client";

import { useState } from "react";
import WorldMap from "@/components/WorldMap";
import LootyBayMap from "@/components/LootyBayMap";
import PinMap from "@/components/PinMap";

const TABS = [
  { id: "world", label: "ワールド" },
  { id: "city", label: "Looty Bay" },
  { id: "mine", label: "自分のマップ" },
] as const;

type Tab = (typeof TABS)[number]["id"];

export default function MapPage() {
  const [tab, setTab] = useState<Tab>("world");
  return (
    <>
      <h1>The Map</h1>
      <p className="sub">砂漠の10地区と Looty Bay の略図。地区をタップすると中身がわかる</p>
      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? "on" : ""} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      {tab === "world" && <WorldMap />}
      {tab === "city" && <LootyBayMap />}
      {tab === "mine" && <PinMap />}
    </>
  );
}
