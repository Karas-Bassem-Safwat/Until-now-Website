import Content from "./Content";
import Note from "./Note";
import Title from "./Title";
import { stripRich } from "../utils/richText";

// Notes first (original order), then the rest sorted naturally: "lab 2" before "lab 10".
const byText = (a, b) =>
  stripRich(a.text).localeCompare(stripRich(b.text), undefined, { numeric: true, sensitivity: "base" });

const sortItems = (items) => [
  ...items.filter((i) => i.type === "note"),
  ...items.filter((i) => i.type !== "note").sort(byText),
];

const Section = ({ section, items: rawItems }) => {
  const items = sortItems(rawItems);

  return (
    <section className="subject-section">
      <Title section={section} />
      {items.length === 0 ? (
        <h2>لا توجد مصادر حتى الآن</h2>
      ) : (
        items.map((item) =>
          item.type === "note" ? (
            <Note key={item._id} text={item.text} />
          ) : (
            <Content key={item._id} text={item.text} url={item.url} />
          ),
        )
      )}
    </section>
  );
};

export default Section;
