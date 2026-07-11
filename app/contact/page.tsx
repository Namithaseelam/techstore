import { Metadata } from "next";

import PageBanner from "@/components/common/PageBanner";
import SectionTitle from "@/components/common/SectionTitle";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact TechStore for product enquiries, customer support and business partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="We're here to help. Reach out to us anytime."
      />

      <section className="container pb-5">
        <div className="row g-5">
          <div className="col-lg-5">
            <SectionTitle title="Get In Touch" centered={false} />

            <div className="mb-4">
              <h5>
                <i className="bi bi-geo-alt-fill me-2 text-primary"></i>
                Address
              </h5>

              <p className="text-muted">
                HITEC City,
                <br />
                Hyderabad,
                <br />
                Telangana,
                <br />
                India
              </p>
            </div>

            <div className="mb-4">
              <h5>
                <i className="bi bi-telephone-fill me-2 text-primary"></i>
                Phone
              </h5>

              <p className="text-muted">+91 98765 43210</p>
            </div>

            <div className="mb-4">
              <h5>
                <i className="bi bi-envelope-fill me-2 text-primary"></i>
                Email
              </h5>

              <p className="text-muted">support@techstore.com</p>
            </div>

            <div>
              <h5>
                <i className="bi bi-clock-fill me-2 text-primary"></i>
                Business Hours
              </h5>

              <p className="text-muted">
                Monday - Saturday
                <br />
                9:00 AM - 7:00 PM
              </p>
            </div>
          </div>

          <div className="col-lg-7">
            <SectionTitle title="Send Us A Message" centered={false} />

            <div className="card shadow-sm border-0">
              <div className="card-body">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
