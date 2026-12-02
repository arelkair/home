import { getCollection } from "astro:content";

export const getPosts = async () =>
  (await getCollection("blog", (post) => import.meta.env.DEV || !post.data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
