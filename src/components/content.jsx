import { parseAlign, renderRich } from "../utils/richText";

const Content = ({ text, url }) => {
  const { center, text: shown } = parseAlign(text);
  return (
  <a href={url} target="_blank" rel="noopener noreferrer" style={{ display: "block", marginBottom: "10px" }}>
    <li>
      <span dir="auto" style={center ? { flex: 1, textAlign: "center" } : undefined}>
        {renderRich(shown)}
      </span>
    </li>
  </a>
  );
};

export default Content;
