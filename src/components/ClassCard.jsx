import React from "react";

export default function ClassCard({ item, reverse }) {
  return (
    <div className={`class-card card ${reverse ? "reverse" : ""}`}>
      <div className="class-media">
        <div className="class-img" aria-label="class image" />
      </div>
      <div className="class-content">
        <h3 className="h3">{item.title}</h3>
        <p className="muted">{item.desc}</p>
        <button className="btn btn-neon" type="button">
          CLASS SCHEDULE
        </button>
      </div>
    </div>
  );
}