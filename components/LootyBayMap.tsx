"use client";

import { useEffect, useRef, useState } from "react";

// Looty Bay の手描きマップ（public/maps/looty-bay.html）を埋め込む
export default function LootyBayMap() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(900);

  // 地図の側から中身の高さを受け取り、枠の中の二重スクロールをなくす
  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow) return;
      const h = Number(e.data?.lootybayHeight);
      if (h > 0) setHeight(h);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <>
      <p className="muted" style={{ margin: "0 0 8px", fontSize: 13 }}>
        2本の指で広げると拡大、ダブルタップでも拡大。地図の下の「全体」で元に戻ります。印をタップすると名前が出ます。
        <a href="/maps/looty-bay.html" target="_blank" rel="noopener" style={{ marginLeft: 6 }}>
          全画面で開く ↗
        </a>
      </p>
      <iframe
        ref={frame}
        src="/maps/looty-bay.html"
        title="Looty Bay 手描きマップ"
        style={{ width: "100%", height, border: 0, borderRadius: 10, display: "block", background: "#2a2118" }}
      />
      <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>
        施設の名前と並びは、ファン製マップ2つ（robrun.city・robrun.win）で照合しました。道と海岸線は位置関係を参考に描いたオリジナルの絵で、建物の形や小道は省いています。
      </p>
    </>
  );
}
