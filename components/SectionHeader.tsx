type SectionHeaderProps = {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeader({
  number,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="section-header">
      <div className="section-header-meta">
        <span className="section-number">
          {number}
        </span>

        <span className="section-line" />

        <span className="section-eyebrow">
          {eyebrow}
        </span>
      </div>

      <div className="section-header-main">
        <h2>{title}</h2>

        {description && (
          <p>{description}</p>
        )}
      </div>
    </div>
  );
}