import { useEffect } from "react";

export default function Seo({ title, description }) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.content = description;
    }
    const url = window.location.href;
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
    const setMeta = (name, content) => {
      let m = document.querySelector(`meta[property="${name}"]`);
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute("property", name);
        document.head.appendChild(m);
      }
      m.setAttribute("content", content);
    };
    if (title) setMeta("og:title", title);
    if (description) setMeta("og:description", description);
    setMeta("og:url", url);
  }, [title, description]);
  return null;
}
