interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionTitle({
  title,
  subtitle,
  centered = true,
}: SectionTitleProps) {
  return (
    <div className={`mb-5 ${centered ? "text-center" : ""}`}>
      <h2 className="fw-bold display-6">{title}</h2>

      {subtitle && <p className="text-muted mt-3 mb-0">{subtitle}</p>}
    </div>
  );
}
