// Section title. `as` lets the same look be reused where an <h3> isn't valid (e.g. inside a button).
const Title = ({ section, as: Tag = "h3" }) => (
  <Tag className={`fas ${section.icon}${Tag === "h3" ? "" : " title-block"}`}>
    {section.key === "summary" ? (
      <>
        {" "}Summaries & <i className="fa-brands fa-youtube"> videos</i>
      </>
    ) : (
      ` ${section.label}`
    )}
  </Tag>
);

export default Title;
