import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function BlogDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setStatus("loading");
        setError("");
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!res.ok) throw new Error("Failed to fetch post");
        const data = await res.json();
        if (!ignore) {
          setPost(data);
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
  }, [id]);

  return (
    <section className="section container">
      <Link className="link" to="/blog">← Back to Blog</Link>

      {status === "loading" && <div className="card center">Loading post...</div>}
      {status === "error" && <div className="card center error">❌ {error}</div>}

      {status === "success" && post && (
        <div className="card">
          <h2 className="h2">{post.title}</h2>
          <p className="muted">{post.body}</p>
        </div>
      )}
    </section>
  );
}
