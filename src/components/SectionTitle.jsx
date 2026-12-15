export default function SectionTitle({ eyebrow, title, link }) {
  return (
    <div className="section-title-row">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {link}
    </div>
  );
}
