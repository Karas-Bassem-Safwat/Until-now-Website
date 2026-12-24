import { useContext } from "react";
import { SubjectsContext } from "../context/subjectsContext";

export default function useSubjects() {
  return useContext(SubjectsContext);
}
