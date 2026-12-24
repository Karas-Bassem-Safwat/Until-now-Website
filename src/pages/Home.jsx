import { useNavigate } from "react-router-dom";
import useSubjects from "../hooks/useSubjects";

const Home = () => {
  const navigate = useNavigate();
  const { subjects } = useSubjects();

  return (
    <div className="select">
      <h1 style={{ textDecoration: "underline" }}>Select a Subject</h1>
      {subjects.map((subject) => (
        <button key={subject._id} onClick={() => navigate(`/${subject.name}`)}>
          {subject.label} <i className={`fas ${subject.icon}`} />
        </button>
      ))}
      <button onClick={() => navigate("/finals")}>
        جدول الفاينال <i className="fas fa-table" />
      </button>
    </div>
  );
};

export default Home;
