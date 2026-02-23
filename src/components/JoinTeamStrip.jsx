import React, { useReducer, useRef, useState } from "react";

const initial = { name: "", email: "", phone: "", goal: "" };

function reducer(state, action) {
  switch (action.type) {
    case "SET":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return initial;
    default:
      return state;
  }
}

export default function JoinTeamStrip() {
  const [state, dispatch] = useReducer(reducer, initial);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const goalRef = useRef(null);

  const validate = () => {
    const e = {};
    if (!state.name.trim()) e.name = "Name required";
    if (!state.email.trim()) e.email = "Email required";
    if (!state.phone.trim()) e.phone = "Phone required";
    if (!state.goal.trim()) e.goal = "Goal required";
    setErrors(e);

    if (e.name) nameRef.current?.focus();
    else if (e.email) emailRef.current?.focus();
    else if (e.phone) phoneRef.current?.focus();
    else if (e.goal) goalRef.current?.focus();

    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    setSuccess(false);
    if (!validate()) return;

    setSuccess(true);
    dispatch({ type: "RESET" });
    setErrors({});
  };

  return (
    <section className="join">
      <div className="container join__inner">
        <div className="join__left card card--media">
          <div className="join__overlay">
            <h2 className="h2">
              JOIN <span className="accent">OUR TEAM</span>
            </h2>
            <p className="muted">
              From associates to personal trainers, join us and transform lives.
            </p>
          </div>
        </div>

        <div className="join__right card">
          <h3 className="h3">Seeking personalized support? Request a call</h3>

          {success && (
            <div className="success">
              ✅ Request submitted! We’ll contact you soon.
            </div>
          )}

          <form onSubmit={onSubmit} className="form">
            <div className="field">
              <input
                ref={nameRef}
                value={state.name}
                onChange={(e) => dispatch({ type: "SET", field: "name", value: e.target.value })}
                placeholder="Your name"
              />
              {errors.name && <div className="error">{errors.name}</div>}
            </div>

            <div className="field">
              <input
                ref={emailRef}
                value={state.email}
                onChange={(e) => dispatch({ type: "SET", field: "email", value: e.target.value })}
                placeholder="Email"
              />
              {errors.email && <div className="error">{errors.email}</div>}
            </div>

            <div className="field">
              <input
                ref={phoneRef}
                value={state.phone}
                onChange={(e) => dispatch({ type: "SET", field: "phone", value: e.target.value })}
                placeholder="Phone"
              />
              {errors.phone && <div className="error">{errors.phone}</div>}
            </div>

            <div className="field">
              <input
                ref={goalRef}
                value={state.goal}
                onChange={(e) => dispatch({ type: "SET", field: "goal", value: e.target.value })}
                placeholder="Goal (fat loss / strength / mobility)"
              />
              {errors.goal && <div className="error">{errors.goal}</div>}
            </div>

            <button className="btn btn-neon w-full" type="submit">
              BECOME A MEMBER
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}