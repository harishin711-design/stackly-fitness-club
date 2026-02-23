import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { mode, toggle } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav__inner container">
        <div className="brand">
          <span className="brand__accent">FITNESS</span> CLUB
        </div>

        <nav className={`nav__links ${open ? "is-open" : ""}`}>
          <NavLink to="/membership" onClick={() => setOpen(false)}>Membership</NavLink>
          <NavLink to="/clubs" onClick={() => setOpen(false)}>Clubs</NavLink>
          <NavLink to="/classes" onClick={() => setOpen(false)}>Classes</NavLink>
          <NavLink to="/training" onClick={() => setOpen(false)}>Training</NavLink>
          <NavLink to="/blog" onClick={() => setOpen(false)}>Blog</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
        </nav>

        <div className="nav__actions">
          <button className="btn btn-ghost" onClick={toggle} aria-label="Toggle theme">
            {mode === "dark" ? "☾" : "☀"}
          </button>

          <button
            className="hamburger"
            onClick={() => setOpen((s) => !s)}
            aria-label="Open menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}