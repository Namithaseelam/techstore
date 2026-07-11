interface PageBannerProps {
  title: string;
  subtitle: string;
}

export default function PageBanner({ title, subtitle }: PageBannerProps) {
  return (
    <section className="bg-primary text-white py-5 mb-5">
      <div className="container text-center">
        <h1 className="display-5 fw-bold">{title}</h1>

        <p className="lead mt-3 mb-0">{subtitle}</p>
      </div>
    </section>
  );
}
