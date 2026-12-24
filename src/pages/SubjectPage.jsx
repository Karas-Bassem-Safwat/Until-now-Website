import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Section from "../components/Section";
import SectionDropdown from "../components/SectionDropdown";
import SectionLabel from "../components/SectionLabel";
import { SECTIONS } from "../config/sections";
import useSubjects from "../hooks/useSubjects";
import useSubjectContent from "../hooks/useSubjectContent";

const SubjectView = ({ subjectName }) => {
  const { subjects, status } = useSubjects();
  const content = useSubjectContent(subjectName);
  const [filter, setFilter] = useState("all");

  const subject = subjects.find((s) => s.name?.toLowerCase() === subjectName.toLowerCase());
  if (status === "ready" && !subject) {
    return (
      <div className="subject-view">
        <h2>Subject not found</h2>
        <Link to="/">Pick a subject from the home page</Link>
      </div>
    );
  }

  const sections = SECTIONS.map((sec) => ({
    ...sec,
    items: content.filter((item) => item.title === sec.key),
  })).filter((sec) => !sec.hideWhenEmpty || sec.items.length > 0);

  // If the selected section disappears (e.g. its last item was removed), fall back to "all".
  const active = sections.some((s) => s.key === filter) ? filter : "all";
  const shown = active === "all" ? sections : sections.filter((s) => s.key === active);

  const options = [{ key: "all", short: "All", label: "All", icon: "fa-layer-group" }, ...sections];

  return (
    <div className="subject-view">
      <div className="filter-bar" role="group" aria-label="Filter by section">
        {options.map((opt) => (
          <button
            key={opt.key}
            type="button"
            className={`filter-btn${active === opt.key ? " active" : ""}`}
            aria-pressed={active === opt.key}
            onClick={() => setFilter(opt.key)}
          >
            <i className={`fas ${opt.icon}`} />
            <span dir="auto"><SectionLabel section={opt} /></span>
          </button>
        ))}
      </div>

      <div className="filter-select-wrap">
        <SectionDropdown options={options} value={active} onChange={setFilter} />
      </div>

      {shown.map((sec) => (
        <Section key={sec.key} section={sec} items={sec.items} />
      ))}
    </div>
  );
};

// key resets the filter and content when the route changes to another subject
const SubjectPage = () => {
  const { subjectName } = useParams();
  return <SubjectView key={subjectName} subjectName={subjectName} />;
};

export default SubjectPage;
