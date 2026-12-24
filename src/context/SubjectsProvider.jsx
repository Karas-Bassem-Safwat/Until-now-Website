import { useEffect, useState } from "react";
import api from "../api/client";
import { SubjectsContext } from "./subjectsContext";

const toArray = (raw) =>
  Array.isArray(raw) ? raw : Array.isArray(raw?.subjects) ? raw.subjects : [];

const SubjectsProvider = ({ children }) => {
  const [state, setState] = useState({ subjects: [], status: "loading" });

  useEffect(() => {
    let active = true;
    api
      .get("/show-subjects")
      .then((r) => active && setState({ subjects: toArray(r.data), status: "ready" }))
      .catch((e) => {
        console.error("subjects error:", e);
        if (active) setState({ subjects: [], status: "error" });
      });
    return () => {
      active = false;
    };
  }, []);

  return <SubjectsContext value={state}>{children}</SubjectsContext>;
};

export default SubjectsProvider;
