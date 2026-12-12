import { STEAM_APP_ID } from "@/lib/data";

// Steam の公開API（キー不要）から同時接続数を取る。5分キャッシュ。
export const revalidate = 300;

export async function GET() {
  try {
    const res = await fetch(
      `https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${STEAM_APP_ID}`,
      { next: { revalidate: 300 } },
    );
    if (!res.ok) throw new Error(String(res.status));
    const json = (await res.json()) as { response?: { player_count?: number; result?: number } };
    const count = json.response?.result === 1 ? json.response.player_count ?? null : null;
    return Response.json({ count, at: Date.now() });
  } catch {
    return Response.json({ count: null, at: Date.now() }, { status: 502 });
  }
}
