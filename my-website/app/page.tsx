import { HomeShowcase } from "@/app/components/HomeShowcase";
import { getAllArticles } from "@/lib/mdx";

export default async function Home() {
  const articles = await getAllArticles();

  return <HomeShowcase articles={articles} />;
}
