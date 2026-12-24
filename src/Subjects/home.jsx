import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../Subjects/api";

const Home = () => {
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const res = await api.get("/show-subjects");
     console.log(res.data);
     
      setSubjects(res.data.subjects);
    };
    getData();
  }, []);

  return (
    <div className="select">
      <h1 style={{ textDecoration: "underline" }}>Select a Subject</h1>
      {subjects.map((subject) => (
        <button
          key={subject._id}
          onClick={() => navigate(`/${subject.name}`)}
        >
          {subject.label} <i className={`fas ${subject.icon}`} />
        </button>
      ))}
    </div>
  );
};

export default Home;
