import type { Metadata } from "next";
import { getTool, TOOLS } from "@/lib/api";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return { title: "Tool not found — Digital Guardian" };
  return {
    title: `${tool.title} — Digital Guardian`,
    description: `${tool.subhead} Free rule-based scam check for India — guidance only, not a guarantee.`,
  };
}

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export default function CheckLayout({ children }: { children: React.ReactNode }) {
  return children;
}
