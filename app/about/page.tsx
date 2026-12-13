import { DATA_UPDATED, SOURCES } from "@/lib/data";

export const metadata = { title: "データについて | ROB RUN 攻略ツール（非公式）" };

export default function AboutPage() {
  return (
    <>
      <h1>House Rules</h1>
      <p className="sub">このサイトとデータについて</p>

      <div className="card">
        <span className="tag y">UNOFFICIAL</span>
        <h2>非公式のファンサイトです</h2>
        <p style={{ margin: 0 }}>
          ROB RUN の非公式ファンツールです。開発元の Kefir とは関係ありません。ROB RUN のゲーム名・登場する名前・画像の権利は、それぞれの権利者にあります。このサイトの地図や絵は、ゲームの画像を使わずに描いたオリジナルです。
        </p>
      </div>

      <div className="card">
        <span className="tag">DATA</span>
        <h2>数値について</h2>
        <ul className="todo">
          <li>データ更新日：{DATA_UPDATED}</li>
          <li>ROB RUN は早期アクセス中のため、値段や性能はアップデートでよく変わります。迷ったときはゲーム内の表示を優先してください</li>
          <li>数値は下の参考サイトなどで調べ、複数の情報源で確かめたものを載せています。説明文はこのサイトの言葉で書いています</li>
          <li>アップデート情報とアイテムの売値は、毎日自動で見直しています</li>
        </ul>
      </div>

      <div className="card">
        <span className="tag">SOURCES</span>
        <h2>参考にしたサイト</h2>
        <table>
          <tbody>
            {SOURCES.map((s) => (
              <tr key={s.url}>
                <td>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.name}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <span className="tag">PRIVACY</span>
        <h2>記録したデータ</h2>
        <p style={{ margin: 0 }}>
          ワイプの設定、栽培タイマー、下見メモ、地図のピンなど、自分で入力した内容はこの端末のブラウザにだけ保存されます。サーバーには送られません。ブラウザのデータを消すと、記録も消えます。
        </p>
      </div>
    </>
  );
}
