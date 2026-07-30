import type { Metadata } from "next";
import { CallToAction, Footer, Header, PageHero, services } from "../components";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Admel services across web, SaaS, cloud, AI, automation, networking, security, and IT advisory.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Capabilities"
          title="The technology you need. Working together."
          description="Admel brings strategy, engineering, infrastructure, and support into one connected delivery team."
        />

        <section className="section page-services">
          <div className="shell">
            {services.map((service) => (
              <article className="service-row" key={service.number}>
                <span className="service-number">{service.number}</span>
                <div>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                </div>
                <ul>
                  {service.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="blueprint-section">
          <div className="shell blueprint-grid">
            <div>
              <p className="eyebrow eyebrow--light">Flexible by design</p>
              <h2>One focused project or an ongoing technology partnership.</h2>
            </div>
            <div className="engagement-list">
              <article>
                <span>01</span>
                <h3>Project delivery</h3>
                <p>A defined outcome, dedicated team, and clear delivery plan.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Embedded expertise</h3>
                <p>Specialist capability that strengthens your existing team.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Technology partner</h3>
                <p>Ongoing strategy, delivery, optimization, and support.</p>
              </article>
            </div>
          </div>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
