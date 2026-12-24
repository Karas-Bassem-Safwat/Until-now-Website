import { FINAL_EXAMS } from "../data/finalSchedule";


const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_MS = 86400000;

const parse = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d, ts: new Date(y, m - 1, d).getTime() };
};

const FinalSchedule = () => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  const exams = FINAL_EXAMS.map((e) => {
    const p = parse(e.date);
    return { ...e, ...p, left: Math.round((p.ts - today) / DAY_MS) };
  }).sort((a, b) => a.ts - b.ts);

  const nextId = exams.find((e) => e.left >= 0)?.id;

  const badge = (e) => {
    if (e.left < 0) return "✓ Done";
    if (e.left === 0) return "Today";
    if (e.left === 1) return "Tomorrow";
    return `In ${e.left} days`;
  };

  return (
    <div className="finals">
      <div className="finals-head">
        <span className="finals-head-icon"><i className="fas fa-table" /></span>
        <h1>جدول الفاينال</h1>
        <p className="finals-sub">{exams.length} exams</p>
      </div>

      <ul className="finals-list">
        {exams.map((e, i) => {
          const state = e.left < 0 ? " is-past" : e.id === nextId ? " is-next" : "";
          return (
            <li key={e.id} className={`final-card${state}`} style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="final-date" aria-hidden="true">
                <span className="final-month">{MONTHS[e.m - 1]}</span>
                <span className="final-dnum">{String(e.d).padStart(2, "0")}</span>
                <span className="final-year">{e.y}</span>
              </div>

              <div className="final-body">
                <h2 className="final-name">{e.name}</h2>
                <div className="final-meta">
                  <span className="final-chip">
                    <i className="fas fa-calendar-day" />
                    <span dir="rtl">{e.day}</span>
                    <span className="final-dot">•</span>
                    <span dir="ltr">{`${String(e.d).padStart(2, "0")}/${String(e.m).padStart(2, "0")}/${e.y}`}</span>
                  </span>
                  <span className="final-chip">
                    <i className="fas fa-clock" />
                    <span dir="ltr">{e.from} – {e.to}</span>
                  </span>
                </div>
              </div>

              <span className="final-badge">{badge(e)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FinalSchedule;
