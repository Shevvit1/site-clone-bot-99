import { useEffect } from "react";
import { canonicalFor, metaFor } from "@/seo/routes";

const setMeta = (selector: string, attr: string, value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

// Keeps <title>, description, canonical and og tags in sync when navigating inside the app.
// The same values are written into the static HTML at build time by scripts/prerender.mjs.
export const Seo = ({ path }: { path: string }) => {
  useEffect(() => {
    const meta = metaFor(path);
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", canonicalFor(path));
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", canonicalFor(path));
  }, [path]);
  return null;
};
