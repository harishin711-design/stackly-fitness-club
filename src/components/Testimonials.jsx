import React, { useMemo, useState } from "react";

export default function Testimonials() {
  const data = useMemo(
    () => [
      { name: "Amélie Laurent", handle: "@alcaurent_", stars: 5, text: "Confidence skyrocketed. Great coaches and atmosphere." },
      { name: "Marvin McKinney", handle: "@alcaurent_", stars: 5, text: "My strength improved fast. Classes are super structured." },
      { name: "Amélie Laurent", handle: "@alcaurent_", stars: 5, text: "Loved the community and guidance on diet + training." },
      { name: "Marvin McKinney", handle: "@alcaurent_", stars: 5, text: "Best decision. Clear progress every week." },
    ],
    []
  );

  const [index, setIndex] = useState(0);

  const visible = [
    data[index % data.length],
    data[(index + 1) % data.length],
    data[(index + 2) % data.length],
    data[(index + 3) % data.length],
  ];

  return (
    <section className="section container">
      <div className="section-head">
        <h2 className="h2">
          GOODLIFE <span className="accent">MOMENTS</span>
        </h2>
        <div className="row">
          <button className="btn btn-ghost" onClick={() => setIndex((i) => (i - 1 + data.length) % data.length)}>
            ←
          </button>
          <button className="btn btn-neon" onClick={() => setIndex((i) => (i + 1) % data.length)}>
            →
          </button>
        </div>
      </div>

      <div className="grid grid-2">
        {visible.map((t, i) => (
          <div className="card" key={t.name + i}>
            <div className="testimonial-top">
              <div className="avatar">{t.name.slice(0, 1)}</div>
              <div>
                <div className="testimonial-name">
                  {t.name} <span className="verified">✔</span>
                </div>
                <div className="muted">{t.handle}</div>
              </div>
            </div>

            <div className="stars">{"★".repeat(t.stars)}</div>
            <p className="muted">{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}