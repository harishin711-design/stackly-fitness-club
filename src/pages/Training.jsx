import React from "react";

export default function Training() {
  return (
    <section className="section container">
      <div className="training">
        <div className="training__text">
          <h2 className="h2">
            TRAINING <span className="accent">PROGRAMS</span>
          </h2>
          <p className="muted">
            Got goals? We’ll help you reach them. Whether it's personal, team or performance
            training, our certified instructors are here to help you succeed.
          </p>
          <button className="btn btn-neon">LEARN MORE ABOUT TRAINING</button>
        </div>

        <div className="training__media">
          <div className="training__small" />
        </div>
      </div>

      <div className="training__wide card card--media" />
    </section>
  );
}