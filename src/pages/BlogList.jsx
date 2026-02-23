import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function BlogList() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setStatus("loading");
        setError("");
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=12");
        if (!res.ok) throw new Error("Failed to fetch posts");
        const data = await res.json();
        if (!ignore) {
          setPosts(data);
          setStatus("success");
        }
      } catch (e) {
        if (!ignore) {
          setStatus("error");
          setError(e.message || "Unknown error");
        }
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="section container">
      <h2 className="h2 center">
        FITNESS <span className="accent">BLOG</span>
      </h2>

      {status === "loading" && <div className="card center">Loading posts...</div>}
      {status === "error" && <div className="card center error">❌ {error}</div>}

      {status === "success" && posts.length === 0 && (
        <div className="card center">No posts found.</div>
      )}

      {status === "success" && posts.length > 0 && (
        <div className="grid grid-3">
          {posts.map((p) => (
            <div className="card" key={p.id}>
              <h3 className="h3">{p.title}</h3>
              <p className="muted">{p.body.slice(0, 90)}...</p>
              <Link className="link" to={`/blog/${p.id}`}>
                Read more →
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}