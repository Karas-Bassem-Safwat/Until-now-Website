import { useParams } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import api from "../Subjects/api";
import Content from "./content";
import Note from "./notes";
import Title from "./Title";

const POLL_INTERVAL = 5000;

// الترتيب جوه كل سكشن: الـ notes الأول (بترتيبها الأصلي)،
// وبعدين باقي الـ content مرتب بالاسم (natural sort: lab 2 قبل lab 10)
const compareByName = (a, b) =>
  (a.text || "").localeCompare(b.text || "", undefined, {
    numeric: true,
    sensitivity: "base",
  });

const sortItems = (items) => {
  const notes = items.filter((item) => item.type === "note");
  const others = items
    .filter((item) => item.type !== "note")
    .sort(compareByName);
  return [...notes, ...others];
};

const Section = ({ title, items: rawItems, hideWhenEmpty = false }) => {
  const items = sortItems(rawItems);

  // لو السكشن ده مش مطلوب يظهر فاضي، متعرضوش خالص
  if (hideWhenEmpty && items.length === 0) return null;

  return (
    <section className="subject-section">
      <Title title={title} />

      {items.length === 0 ? (
        <h2>لا يوجد مصادر حتى الآن</h2>
      ) : (
        items.map((item) =>
          item.type === "note" ? (
            <Note key={item._id} text={item.text} />
          ) : (
            <Content
              key={item._id}
              content_text={item.text}
              content_link={item.url}
            />
          ),
        )
      )}
    </section>
  );
};

const SubjectPage = () => {
  const { subjectName } = useParams();
  const [content, setContent] = useState([]);

  const fetchContent = useCallback(async () => {
    try {
      const subjectRes = await api.get("/show-subject", {
        params: { name: subjectName },
      });
      const subjectData = subjectRes.data.subject;

      const contentRes = await api.get("/show-content", {
        params: { subject: subjectData.name },
      });

      setContent((prev) => {
        const newData = contentRes.data.content || [];
        return JSON.stringify(prev) !== JSON.stringify(newData)
          ? newData
          : prev;
      });
    } catch (err) {
      console.error("Fetch error:", err);
    }
  }, [subjectName]);

  useEffect(() => {
    fetchContent();
    const id = setInterval(fetchContent, POLL_INTERVAL);
    return () => clearInterval(id);
  }, [fetchContent]);

  const sections = [
    { title: "exam_format", hideWhenEmpty: true },
    { title: "lecture" },
    { title: "lab" },
    { title: "sheet" },
    { title: "summary" },
    { title: "exams" },
  ];

  return (
    <div className="subject-view">
      {sections.map(({ title, hideWhenEmpty }) => (
        <Section
          key={title}
          title={title}
          hideWhenEmpty={hideWhenEmpty}
          items={content.filter((item) => item.title === title)}
        />
      ))}
    </div>
  );
};

export default SubjectPage;
