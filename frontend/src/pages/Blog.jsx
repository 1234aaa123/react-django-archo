import { useEffect, useState } from "react";
import client from "../api/client.js";
import Seo from "../components/Seo.jsx";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    client.get("/blog/").then(r => setPosts(r.data.results || r.data));
  }, []);
  return (
    <>
      <Seo title="Blog — Architecture" description="Thoughts on architecture and design." />
      <section>
        <h2>Blog</h2>
        <div className="grid blog">
          {posts.map(p => (
            <article key={p.id} className="post-card">
              {p.cover_image && <img src={p.cover_image} alt={p.title} loading="lazy" />}
              <h3>{p.title}</h3>
              <p>{p.content.slice(0, 200)}...</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

