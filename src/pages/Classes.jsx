import React, { useMemo, useState, useCallback } from "react";


import cardioImg from "../assets/images/cardio.jpg";
import strengthImg from "../assets/images/strength.jpg";
import mindImg from "../assets/images/mind-body.jpg";
import cyclingImg from "../assets/images/training-2.jpg";

export default function Classes() {
  const [filter, setFilter] = useState("All");

  const classes = useMemo(
    () => [
      {
        id: 1,
        title: "Cardio",
        category: "Cardio",
        desc: "Boost your heart rate and burn calories with high-intensity cardio sessions.",
        img: cardioImg,
      },
      {
        id: 2,
        title: "Strength",
        category: "Strength",
        desc: "Build muscle and power with structured strength training programs.",
        img: strengthImg,
      },
      {
        id: 3,
        title: "Mind & Body",
        category: "Mind & Body",
        desc: "Improve flexibility and balance with yoga and mindfulness sessions.",
        img: mindImg,
      },
      {
        id: 4,
        title: "Cycling",
        category: "Cycling",
        desc: "High-energy cycling classes designed for endurance and stamina.",
        img: cyclingImg,
      },
    ],
    []
  );

  // ✅ useCallback (memoized filter function)
  const filterClasses = useCallback(
    (list) => {
      if (filter === "All") return list;
      return list.filter((c) => c.category === filter);
    },
    [filter]
  );

  const filtered = useMemo(() => filterClasses(classes), [classes, filterClasses]);

  const filters = ["All", "Cardio", "Strength", "Mind & Body", "Cycling"];

  return (
    <div className="classes-page">
      <header className="classes-hero">
        <h1 className="classes-title">
          FITNESS <span>CLASSES</span>
        </h1>

        <div className="classes-filters">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
              type="button"
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      <section className="classes-list">
        {filtered.length === 0 ? (
          <div className="empty-state">No classes found.</div>
        ) : (
          filtered.map((item, index) => (
            <article
              key={item.id}
              className={`class-card ${index % 2 === 1 ? "reverse" : ""}`}
            >
              <div className="class-media">
                <img src={item.img} alt={item.title} />
              </div>

              <div className="class-content">
                <h3 className="class-name">{item.title}</h3>
                <p className="class-desc">{item.desc}</p>

                <button className="neon-outline-btn" type="button">
                  CLASS SCHEDULE
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}