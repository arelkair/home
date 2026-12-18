import type { APIContext } from "astro";
import { getPosts } from "../data/blog";
import { linkTo, releaseUrl, releases } from "../data/releases";

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export async function GET({ site }: APIContext) {
  const origin = site!.origin;
  const posts = (await getPosts()).map(({ id, data }) => ({ title: data.title, text: data.description, url: `${origin}/blog/${id}`, id: `${origin}/blog/${id}`, date: data.date }));
  const log = releases.map(({ version, date, text }) => ({ title: `Wii Party Recomp ${version}`, text, url: linkTo(version), id: releaseUrl(version), date: new Date(date) }));
  const items = [...posts, ...log]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .map(
      ({ title, text, url, id, date }) =>
        `<item><title>${escape(title)}</title><description>${escape(text)}</description><link>${url}</link><guid>${id}</guid><pubDate>${date.toUTCString()}</pubDate></item>`,
    )
    .join("");
  const feed = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Arel Kair</title><link>${origin}/blog</link><description>Posts and project releases</description><language>en</language>${items}</channel></rss>`;
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml" } });
}
