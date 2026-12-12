import { notFound } from "next/navigation";
import GuideBody from "@/components/GuideBody";
import { GUIDES } from "@/lib/content";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  return { title: g ? `${g.title} | ROB RUN 攻略ツール（非公式）` : "ガイド" };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  return <GuideBody slug={g.slug} />;
}
