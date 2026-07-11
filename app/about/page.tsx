import { Metadata } from "next";

import PageBanner from "@/components/common/PageBanner";
import SectionTitle from "@/components/common/SectionTitle";
import FeatureCard from "@/components/common/FeatureCard";
import TeamMemberCard from "@/components/about/TeamMember";

import team from "@/data/team.json";
import { TeamMember } from "@/types/team";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about TechStore, our mission, vision and the passionate team behind our electronics store.",
};

const teamMembers = team as TeamMember[];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About TechStore"
        subtitle="Delivering premium electronics with quality, trust and customer satisfaction."
      />

      <section className="container mb-5">
        <SectionTitle
          title="Who We Are"
          subtitle="TechStore is a modern online electronics store focused on delivering premium gadgets with outstanding customer experience."
        />

        <div className="row">
          <div className="col-lg-6 mb-4">
            <h3 className="fw-bold">Our Mission</h3>

            <p className="text-muted">
              Our mission is to make the latest technology accessible to
              everyone through quality products, competitive pricing and
              excellent customer support.
            </p>
          </div>

          <div className="col-lg-6 mb-4">
            <h3 className="fw-bold">Our Vision</h3>

            <p className="text-muted">
              We aim to become one of the most trusted online electronics stores
              by continuously improving our customer experience and product
              quality.
            </p>
          </div>
        </div>
      </section>

      <section className="container mb-5">
        <SectionTitle
          title="Why Choose Us"
          subtitle="Everything you need from a trusted electronics store."
        />

        <div className="row">
          <FeatureCard
            icon="bi bi-truck"
            title="Fast Delivery"
            description="Quick and secure delivery across the country."
          />

          <FeatureCard
            icon="bi bi-award"
            title="Premium Quality"
            description="Only genuine products from trusted brands."
          />

          <FeatureCard
            icon="bi bi-headset"
            title="24/7 Support"
            description="Our support team is always available to help."
          />

          <FeatureCard
            icon="bi bi-shield-check"
            title="Secure Shopping"
            description="Safe payments and secure shopping experience."
          />
        </div>
      </section>

      <section className="container pb-5">
        <SectionTitle
          title="Meet Our Team"
          subtitle="The people behind TechStore."
        />

        <div className="row">
          {teamMembers.map((member) => (
            <TeamMemberCard
              key={member.name}
              image={member.image}
              name={member.name}
              designation={member.designation}
            />
          ))}
        </div>
      </section>
    </>
  );
}
