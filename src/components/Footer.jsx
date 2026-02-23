import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__neon" />
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="brand">
            <span className="brand__accent">FITNESS</span> CLUB
          </div>
          <p className="muted">Unlock your potential with personalized training programs.</p>
        </div>

        <div className="footer__links">
          <Link to="/about">About</Link>
          <Link to="/classes">Testimonials</Link>
          <Link to="/membership">Membership</Link>
          <Link to="/contact">Contacts</Link>
        </div>
      </div>
    </footer>
  );
}