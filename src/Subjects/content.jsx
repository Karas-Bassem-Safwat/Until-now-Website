const Content = ({ content_text, content_link }) => {
  return (
    <a
      href={content_link}
      target="_blank"
      rel="noopener noreferrer"
      style={{ display: "block", marginBottom: "10px" }}
    >
      <li>{content_text}</li>
    </a>
  );
};

export default Content;