import React from "react";

export default function StatsGrid() {
  const stats = [
    { value: "10K", label: "Members" },
    { value: "1K", label: "Trainers" },
    { value: "72", label: "Classes" },
    { value: "20K", label: "Hours Trained" },
  ];

  return (
    <div className="stats">
      {stats.map((s) => (
        <div className="stat-card" key={s.label}>
          <div className="stat-value">{s.value}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}