// Text of a section as shown in the filter (desktop buttons + mobile dropdown).
// Same wording as <Title>: the summaries section gets the YouTube icon next to "videos".
const SectionLabel = ({ section, full = false }) => {
  if (section.key === "summary") {
    return (
      <>
        Summaries &amp; <i className="fa-brands fa-youtube" aria-hidden="true" /> videos
      </>
    );
  }
  return <>{full ? section.label : section.short}</>;
};

export default SectionLabel;
