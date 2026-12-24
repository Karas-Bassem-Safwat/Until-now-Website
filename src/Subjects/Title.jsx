import "../style.css";
const Title = ({ title }) => {
  if (title == "lecture") {
    return <h3 className="fas fa-chalkboard-user"> Lectures</h3>;
  } else if (title == "lab") {
    return <h3 className="fas fa-laptop-code"> Labs</h3>;
  } else if (title == "sheet") {
    return <h3 className="fas fa-tasks"> Sheets & Assignments</h3>;
  } else if (title == "summary") {
    return (
      <h3 className="fa-solid fa-file">
        {" "}
        Sumaries & <i className="fa-brands fa-youtube"> videos</i>
      </h3>
    );
  } else if (title == "exams") {
    return <h3 className="	fas fa-file-alt"> Exams</h3>;
  } else if (title == "exam_format") {
    return <h3 className="fas fa-file-alt"> شكل الامتحان</h3>;
  }

  return null;
};

export default Title;
