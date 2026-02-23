import React from "react";
import NeonTicker from "../components/NeonTicker";
import StatsGrid from "../components/StatsGrid";
import Testimonials from "../components/Testimonials";
import JoinTeamStrip from "../components/JoinTeamStrip";
import ImageUploadCard from "../components/ImageUploadCard";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__left">
            <div className="pill">Join and Save 20%.</div>

            <h1 className="hero__title">
              LIVE YOUR <span className="accent">GOOD</span> LIFE
            </h1>

            <p className="hero__desc">
              Unlock your potential with personalized training programs designed by experienced
              coaches. Achieve your fitness goals faster and more effectively than ever before.
            </p>

            <div className="row">
              <button className="btn btn-neon">BECOME A MEMBER</button>
              <button className="btn btn-ghost">JOIN US</button>
            </div>

            <div className="social-proof">
              <div className="avatars">
                <span className="av" />
                <span className="av" />
                <span className="av" />
                <span className="av" />
              </div>
              <div>
                <div className="stars">★★★★★</div>
                <div className="muted">500+ Satisfied Customers</div>
              </div>
            </div>
          </div>

          <div className="hero__right">
            <img src="/images/hero-1.jpg" alt="Hero 1"/>
            <img src="/images/hero-2.jpg" alt="Hero 2"/>
        </div>
        </div>
      </section>

      <NeonTicker />

      <section className="section container">
        <div className="about-strip">
          <div className="about-strip__left">
            <h2 className="h2">
              WE BELIEVE FITNESS ISN’T JUST ABOUT LIFTING WEIGHTS{" "}
              <span className="accent">IT’S ABOUT BUILDING</span>
            </h2>
          </div>

          <div className="about-strip__right">
            <p className="muted">
              We combine advanced training techniques, personalized programs, and cutting-edge
              equipment to deliver a premium fitness experience. Step inside and experience a
              fitness journey built around focus.
            </p>
            <button className="btn btn-neon">ABOUT US</button>
          </div>
        </div>

        <StatsGrid />
      </section>

      <section className="section container">
        <div className="grid grid-2">
          <ImageUploadCard />
          <div className="card">
            <h3 className="h3">Why Fitness Club?</h3>
            <p className="muted">
              Clean UI + strong logic. This project uses useState, useEffect, useContext, useRef,
              useCallback, useReducer, conditional rendering, list rendering and routing.
            </p>
            <div className="row">
              <button className="btn btn-neon">Explore Classes</button>
              <button className="btn btn-ghost">Training Plans</button>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <JoinTeamStrip />
    </>
  );
}