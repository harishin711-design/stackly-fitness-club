import React from "react";

export default function ClassFilter({ value, onChange }) {
  const filters = ["All", "Cardio", "Strength", "Mind & Body", "Cycling"];

  return (
    <div className="filter">
      {filters.map((f) => (
        <button
          key={f}
          className={`btn ${value === f ? "btn-neon" : "btn-ghost"}`}
          onClick={() => onChange(f)}
          type="button"
        >
          {f}
        </button>
      ))}
    </div>
  );
}