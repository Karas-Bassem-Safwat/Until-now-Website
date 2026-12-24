const LinkItem = ({ text, url }) => (
  <li>
    <a className="link-item" href={url} target="_blank" rel="noopener noreferrer">
      <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
      <span dir="auto">{text}</span>
    </a>
  </li>
);

export default LinkItem;
