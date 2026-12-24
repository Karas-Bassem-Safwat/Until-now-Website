import { useEffect, useRef, useState } from "react";
import SectionLabel from "./SectionLabel";

// Mobile section filter.
// - Every option is its own bordered card (icon box + label + check) with a gap between cards,
//   so a tap can only land on one clearly-marked target.
// - Icons are plain <i class="fa-solid ..."> elements inside a fixed-size box, so they don't
//   inherit font/weight/letter-spacing from the section-title styles.
// - A backdrop swallows the "tap outside" so it can't also trigger a link underneath the menu.
const SectionDropdown = ({ options, value, onChange }) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const current = options.find((o) => o.key === value) || options[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    menuRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const onMenuKeyDown = (e) => {
    if (e.key === "Tab") return setOpen(false);
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const items = [...menuRef.current.querySelectorAll('[role="option"]')];
    const i = items.indexOf(document.activeElement);
    const step = e.key === "ArrowDown" ? 1 : -1;
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (i + step + items.length) % items.length;
    items[next]?.focus();
  };

  const choose = (key) => {
    onChange(key);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className={`dd${open ? " dd-open" : ""}`}>
      {open && <div className="dd-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}

      <button
        type="button"
        ref={triggerRef}
        className="dd-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Filter by section: ${current.label}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="dd-icon">
          <i className={`fa-solid ${current.icon}`} aria-hidden="true" />
        </span>
        <span className="dd-label" dir="auto"><SectionLabel section={current} full /></span>
        <span className="dd-caret-box">
          <i className="fa-solid fa-chevron-down dd-caret" aria-hidden="true" />
        </span>
      </button>

      {open && (
        <div className="dd-menu" role="listbox" ref={menuRef} onKeyDown={onMenuKeyDown}>
          {options.map((o) => {
            const selected = o.key === current.key;
            return (
              <button
                key={o.key}
                type="button"
                role="option"
                aria-selected={selected}
                className={`dd-option${selected ? " selected" : ""}`}
                onClick={() => choose(o.key)}
              >
                <span className="dd-icon">
                  <i className={`fa-solid ${o.icon}`} aria-hidden="true" />
                </span>
                <span className="dd-label" dir="auto"><SectionLabel section={o} full /></span>
                <i className={`fa-solid fa-check dd-check${selected ? " on" : ""}`} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SectionDropdown;
