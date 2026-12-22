import SearchBox from "@/components/SearchBox";

export const metadata = { title: "サイト内検索", description: "ROB RUN の強盗先・アイテム・武器・車・鍵・用語・ガイドをまとめて検索。" };

export default function SearchPage() {
  return (
    <>
      <h1>Ask the Clerk</h1>
      <p className="sub">ひらがな・カタカナ・英語名、どれでも探せます</p>
      <SearchBox />
    </>
  );
}
