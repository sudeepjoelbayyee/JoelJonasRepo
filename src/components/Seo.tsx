import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
  path?: string;
}

export function Seo({ title, description, path }: SeoProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        const [name, content] = selector.match(/\[(.+?)="(.+?)"\]/)?.slice(1) ?? [];
        if (name && content) el.setAttribute(name, content);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    if (path) setMeta('meta[property="og:url"]', 'content', path);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
  }, [title, description, path]);

  return null;
}
