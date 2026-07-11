interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <div className="col-md-6 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm border-0 text-center">
        <div className="card-body p-4">
          <i className={`${icon} display-5 text-primary`}></i>

          <h5 className="fw-bold mt-4">{title}</h5>

          <p className="text-muted">{description}</p>
        </div>
      </div>
    </div>
  );
}
