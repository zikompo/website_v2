import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleBySlug, getAllArticles } from "@/lib/mdx";
import { FontSizeControl } from "./FontSizeControl";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Blogs — Zikora Chinedu" };
  return {
    title: `${article.metadata.title} — Zikora Chinedu`,
    description: article.metadata.description,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { default: MDXContent } = article;

  return (
    <article className="max-w-[66ch] mx-auto">
      <FontSizeControl slug={slug}>
        <div className="prose dark:prose-invert max-w-none">
          <MDXContent />
        </div>
      </FontSizeControl>
    </article>
  );
}

export async function generateStaticParams() {
  const articles = await getAllArticles();

  return articles.map((article) => ({
    slug: article.slug,
  }));
}
