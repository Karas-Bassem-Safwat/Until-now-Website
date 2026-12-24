import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "./Subjects/api";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [subjects, setSubjects] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    api
      .get("/show-subjects")
      .then((r) => {
        const raw = r.data;
        const arr = Array.isArray(raw)
          ? raw
          : Array.isArray(raw?.subjects)
            ? raw.subjects
            : [];
        setSubjects(arr);
      })
      .catch((e) => console.error("subjects error:", e));
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const slug = decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g, ""));
  const current = subjects?.find(
    (s) => s.name?.toLowerCase() === slug.toLowerCase()
  );
  const isHome = location.pathname === "/";

  return (
    <nav className="navbar">
      <div className="nav-inner">
        {/* Logo */}
        <span
          className="nav-logo"
          onClick={() => navigate("/")}
          style={{ color: "rgb(66, 189, 227)" }}
        >
          <i
            className={`fa-solid fa-graduation-cap logo-cap${current ? " has-subject" : ""}`}
          />
          {current && (
            <i className={`fas ${current.icon} logo-subject-icon`} />
          )}
          <span className={`logo-text${current ? " has-subject" : ""}`}>
            UntilNow
          </span>
          {current && (
            <span className="logo-subject">{current.label || current.name}</span>
          )}
        </span>

        {/* Breadcrumb — desktop only (hidden on mobile via CSS) */}
        {current && (
          <div className="nav-crumb">
            <span className="crumb-sep">/</span>
            <i className={`fas ${current.icon}`} />
            <span>{current.label}</span>
          </div>
        )}

        {/* Desktop nav links */}
        <ul className="nav-links desktop-only">
          <li
            className={isHome ? "nav-active" : ""}
            onClick={() => navigate("/")}
          >
            <i className="fas fa-home" style={{ marginRight: "5px" }} />
            Home
          </li>
          {subjects.map((s) => (
            <li
              key={s._id}
              className={current?._id === s._id ? "nav-active" : ""}
              onClick={() => navigate(`/${s.name}`)}
              style={{ marginRight: "10px" }}
            >
              <i className={`fas ${s.icon}`} style={{ marginRight: "5px" }} />
              {s.label}
            </li>
          ))}
        </ul>

        {/* Burger button — mobile only */}
        <button
          className={`burger-btn${open ? " burger-open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`mobile-nav${open ? " mobile-nav-open" : ""}`}>
        <ul>
          <li
            className={isHome ? "nav-active" : ""}
            onClick={() => navigate("/")}
          >
            <i className="fas fa-home" />
            <span>Home</span>
          </li>
          {subjects.map((s) => (
            <li
              key={s._id}
              className={current?._id === s._id ? "nav-active" : ""}
              onClick={() => navigate(`/${s.name}`)}
            >
              <i className={`fas ${s.icon}`} />
              <span>{s.label || s.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;