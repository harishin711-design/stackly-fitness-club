import React from "react";
import JoinTeamStrip from "../components/JoinTeamStrip";

export default function Contact() {
  return (
    <>
      <section className="section container">
        <h2 className="h2">Contact</h2>
        <div className="card">
          <p className="muted">Use the form below to request a call.</p>
        </div>
      </section>
      <JoinTeamStrip />
    </>
  );
}