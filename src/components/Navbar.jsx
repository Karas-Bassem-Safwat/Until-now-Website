import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import useSubjects from "../hooks/useSubjects";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { subjects } = useSubjects();
  const [open, setOpen] = useState(false);

  const go = (path) => {
    setOpen(false);
    navigate(path);
  };

  const slug = decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g, ""));
  const current = subjects.find((s) => s.name?.toLowerCase() === slug.toLowerCase());
  const isHome = location.pathname === "/";
  const isFinals = location.pathname.replace(/\/+$/, "") === "/finals";

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <span className="nav-logo" onClick={() => go("/")} style={{ color: "rgb(66, 189, 227)" }}>
          <i className={`fa-solid fa-graduation-cap logo-cap${current ? " has-subject" : ""}`} />
          {current && <i className={`fas ${current.icon} logo-subject-icon`} />}
          <span className={`logo-text${current ? " has-subject" : ""}`}>UntilNow</span>
          {current && <span className="logo-subject">{current.label || current.name}</span>}
        </span>

        {current && (
          <div className="nav-crumb">
            <span className="crumb-sep">/</span>
            <i className={`fas ${current.icon}`} />
            <span>{current.label}</span>
          </div>
        )}

        <ul className="nav-links desktop-only">
          <li className={isHome ? "nav-active" : ""} onClick={() => go("/")}>
            <i className="fas fa-home" style={{ marginRight: "5px" }} />
            Home
          </li>
          {subjects.map((s) => (
            <li
              key={s._id}
              className={current?._id === s._id ? "nav-active" : ""}
              onClick={() => go(`/${s.name}`)}
              style={{ marginRight: "10px" }}
            >
              <i className={`fas ${s.icon}`} style={{ marginRight: "5px" }} />
              {s.label}
            </li>
          ))}
          <li className={isFinals ? "nav-active" : ""} onClick={() => go("/finals")}>
            <i className="fas fa-table" style={{ marginRight: "5px" }} />
            جدول الفاينال
          </li>
        </ul>

        <button
          className={`burger-btn${open ? " burger-open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-nav${open ? " mobile-nav-open" : ""}`}>
        <ul>
          <li className={isHome ? "nav-active" : ""} onClick={() => go("/")}>
            <i className="fas fa-home" />
            <span>Home</span>
          </li>
          {subjects.map((s) => (
            <li
              key={s._id}
              className={current?._id === s._id ? "nav-active" : ""}
              onClick={() => go(`/${s.name}`)}
            >
              <i className={`fas ${s.icon}`} />
              <span>{s.label || s.name}</span>
            </li>
          ))}
          <li className={isFinals ? "nav-active" : ""} onClick={() => go("/finals")}>
            <i className="fas fa-table" />
            <span>جدول الفاينال</span>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
