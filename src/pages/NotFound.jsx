import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section container">
      <div className="card center">
        <h2 className="h2">404</h2>
        <p className="muted">Page not found.</p>
        <Link className="link" to="/">Go Home →</Link>
      </div>
    </section>
  );
}