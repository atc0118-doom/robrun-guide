"use client";

// Looty Bay の手描きマップ（public/maps/looty-bay.html）を埋め込む
export default function LootyBayMap() {
  return (
    <>
      <p className="muted" style={{ margin: "0 0 8px", fontSize: 13 }}>
        2本の指で広げると拡大、ダブルタップでも拡大。印をタップすると名前が出ます。
        <a href="/maps/looty-bay.html" target="_blank" rel="noopener" style={{ marginLeft: 6 }}>
          全画面で開く ↗
        </a>
      </p>
      <iframe
        src="/maps/looty-bay.html"
        title="Looty Bay 手描きマップ"
        style={{ width: "100%", height: "88vh", border: 0, borderRadius: 10, display: "block", background: "#2a2118" }}
      />
      <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>
        施設の位置は MetaForge・Wikily のファン製マップを参考にした目安です。道や建物の絵はオリジナルの略図で、実際の街とは形が違います。
      </p>
    </>
  );
}
