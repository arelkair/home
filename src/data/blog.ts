import { getCollection, type CollectionEntry } from "astro:content";

export async function getPosts() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function minutes({ body = "" }: CollectionEntry<"blog">) {
  return Math.max(1, Math.round(body.split(/\s+/).length / 220));
}
