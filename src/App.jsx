import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import SubjectPage from "./pages/SubjectPage.jsx";
import FinalSchedule from "./pages/FinalSchedule.jsx";

const App = () => (
  <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/finals" element={<FinalSchedule />} />
      <Route path="/:subjectName" element={<SubjectPage />} />
    </Routes>
  </>
);

export default App;
