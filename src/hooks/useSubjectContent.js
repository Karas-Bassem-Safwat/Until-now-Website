import { useEffect, useState } from "react";
import api from "../api/client";

const POLL_INTERVAL = 5000;

export default function useSubjectContent(subjectName) {
  const [content, setContent] = useState([]);

  useEffect(() => {
    let active = true;

    const load = async () => {
      if (document.hidden) return;
      try {
        const { data: s } = await api.get("/show-subject", { params: { name: subjectName } });
        const { data } = await api.get("/show-content", { params: { subject: s.subject.name } });
        if (!active) return;
        const next = data.content || [];
        setContent((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    load();
    const id = setInterval(load, POLL_INTERVAL);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [subjectName]);

  return content;
}
