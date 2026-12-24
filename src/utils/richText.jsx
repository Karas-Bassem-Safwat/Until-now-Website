// Renders text that may contain [b]bold[/b] and [u]underline[/u].
// For old/other data it also understands <b>..</b> and the HTML-escaped form
// &lt;b&gt;..&lt;/b&gt; (what a backend that escapes input would have stored).
// Only these two tags are understood, and they are turned into real React
// elements (no innerHTML), so nothing else typed in the text can run as HTML.
// Unclosed tags are closed at the end of the string; stray closing tags show as text.
const T = String.raw`(?:\[(\/?)([bu])\]|<(\/?)([bu])>|&lt;(\/?)([bu])&gt;)`;
const SPLIT = new RegExp(`(${T.replace(/\((?!\?)/g, "(?:")})`, "gi"); // one capture group only, so split() keeps the tags
const TAG = new RegExp(`^${T}$`, "i");

export function renderRich(text) {
  const parts = String(text ?? "").split(SPLIT);
  const stack = [{ tag: null, children: [] }];
  let key = 0;

  const closeTop = () => {
    const frame = stack.pop();
    const El = frame.tag === "b" ? "strong" : "u";
    stack[stack.length - 1].children.push(<El key={key++}>{frame.children}</El>);
  };

  for (const part of parts) {
    const m = TAG.exec(part);
    const slash = m && (m[1] || m[3] || m[5]);
    const name = m && (m[2] || m[4] || m[6]);
    if (!m) {
      if (part) stack[stack.length - 1].children.push(part);
      continue;
    }
    const tag = name.toLowerCase();
    if (!slash) {
      stack.push({ tag, children: [] });
      continue;
    }
    const idx = stack.map((f) => f.tag).lastIndexOf(tag);
    if (idx < 1) {
      stack[stack.length - 1].children.push(part); // stray closing tag
      continue;
    }
    while (stack.length > idx) closeTop();
  }
  while (stack.length > 1) closeTop();

  return stack[0].children;
}

const CENTER = /^\s*\[c\]([\s\S]*?)(?:\[\/c\])?\s*$/i;

// A line wrapped in [c]...[/c] is centered (like Ctrl+E in Word).
export function parseAlign(line) {
  const m = CENTER.exec(String(line ?? ""));
  return m ? { center: true, text: m[1] } : { center: false, text: String(line ?? "") };
}

export const stripRich = (text) =>
  String(text ?? "")
    .replace(new RegExp(T, "gi"), "")
    .replace(/\[\/?c\]/gi, "");
