import { useEffect } from "react";
import { site } from "@/data/site";

interface SeoProps {
  title?: string;
  description?: string;
  path?: string;
}

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    const [key, val] = selector.replace(/meta\[|\]/g, "").split("=");
    el.setAttribute(key, val.replace(/["']/g, ""));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/** Lightweight per-page SEO — updates title, description, OG/Twitter and canonical. */
export function Seo({ title, description, path = "/" }: SeoProps) {
  useEffect(() => {
    const fullTitle = title ? `${title} — Tang Sonika` : `${site.name} — ${site.title}`;
    const desc = description ?? site.intro;
    document.title = fullTitle;

    setMeta('meta[name="description"]', "content", desc);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", desc);
    setMeta('meta[property="og:url"]', "content", `${site.url}${path}`);
    setMeta('meta[name="twitter:title"]', "content", fullTitle);
    setMeta('meta[name="twitter:description"]', "content", desc);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${site.url}${path}`;
  }, [title, description, path]);

  return null;
}
