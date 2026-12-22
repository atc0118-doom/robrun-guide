// 公開URL。Vercel では本番ドメインが自動で入る。
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = host ? `https://${host}` : "http://localhost:3000";
