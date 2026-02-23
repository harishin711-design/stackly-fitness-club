import React from "react";

export default function NeonTicker({ text = "#FITNESS CLUB" }) {
  const items = Array.from({ length: 18 }, (_, i) => (
    <span key={i} className="ticker__item">{text}</span>
  ));

  return (
    <div className="ticker">
      <div className="ticker__track">{items}</div>
    </div>
  );
}