import { parseAlign, renderRich } from "../utils/richText";

const styles = {
  box: {
    position: "relative",
    margin: "4px 0 14px",
    padding: "14px 18px 14px 20px",
    background:
      "linear-gradient(135deg, rgba(66,189,227,0.14) 0%, rgba(66,189,227,0.04) 60%, transparent 100%)",
    border: "1px dashed rgba(66,189,227,0.45)",
    borderLeft: "4px solid var(--accent, #42bde3)",
    borderRadius: "4px 14px 14px 4px",
    boxShadow:
      "0 0 18px rgba(66,189,227,0.08), inset 0 0 24px rgba(66,189,227,0.03)",
    direction: "ltr",
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
  },
  iconBox: {
    flexShrink: 0,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "24px",
    height: "24px",
    marginTop: "6px",
    borderRadius: "6px",
    background: "var(--accent-dim, rgba(66,189,227,0.15))",
    border: "1px solid rgba(66,189,227,0.4)",
    fontSize: "0.75rem",
    lineHeight: 1,
  },
  content: {
    flex: 1,          // ياخد باقي العرض كله
    minWidth: 0,
  },
  line: {
    display: "block",
    color: "var(--text, #e2e8f0)",
    fontSize: "0.93rem",
    lineHeight: 2,
    unicodeBidi: "plaintext",
    textAlign: "start",
  },
};

const Note = ({ text }) => (
  <div style={styles.box}>
    <span style={styles.iconBox}>📌</span>
    <div style={styles.content}>
      {String(text)
        .split(/\r?\n/)
        .map((raw, i) => {
          const { center, text: line } = parseAlign(raw);
          return (
            <div
              key={i}
              dir="auto"
              style={center ? { ...styles.line, textAlign: "center" } : styles.line}
            >
              {line.trim() === "" ? "\u00A0" : renderRich(line)}
            </div>
          );
        })}
    </div>
  </div>
);

export default Note;