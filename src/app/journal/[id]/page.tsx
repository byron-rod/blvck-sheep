import { Metadata } from "next";
import { journalData } from "@/data/journal";
import JournalArticleClient from "./JournalArticleClient";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const article = journalData.find((item) => item.id === id);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/journal/${article.id}`,
    },
    openGraph: {
      title: `${article.title} | Blvck Sheep Guatemala`,
      description: article.excerpt,
      url: `https://www.blvck-sheep.com/journal/${article.id}`,
      type: "article",
      images: [{ url: article.heroImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.heroImage],
    },
  };
}

export default function JournalArticlePage({ params }: Props) {
  return <JournalArticleClient params={params} />;
}
