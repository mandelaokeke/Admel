import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CallToAction, Footer, Header, services } from "./components";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-orbit hero-orbit--one" />
          <div className="hero-orbit hero-orbit--two" />
          <div className="shell hero-grid">
            <div className="hero-content">
              <p className="eyebrow eyebrow--blue">
                Full-spectrum technology partner
              </p>
              <h1>
                One partner.
                <br />
                <span>Every layer connected.</span>
              </h1>
              <p className="hero-copy">
                Admel designs, builds, and supports the technology that keeps
                ambitious businesses moving—from the first idea to the systems
                behind it.
              </p>
              <div className="button-row">
                <Link className="button button--primary" href="/contact">
                  Start a project <span aria-hidden="true">↗</span>
                </Link>
                <Link className="text-link" href="/services">
                  Explore our capabilities <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div
              className="architecture-visual"
              aria-label="Admel connected technology architecture"
            >
              <div className="architecture-header">
                <div className="architecture-title">
                  <span className="architecture-mark">
                    <Image src="/admel-mark.png" alt="" width={40} height={40} />
                  </span>
                  <div>
                    <span>Admel architecture</span>
                    <strong>One connected technology stack</strong>
                  </div>
                </div>
                <span className="architecture-badge">Built as one system</span>
              </div>

              <div className="architecture-stack">
                <span className="architecture-rail" aria-hidden="true" />
                <article className="architecture-layer">
                  <span className="layer-index">01</span>
                  <div>
                    <h2>Web & SaaS</h2>
                    <p>Digital products and platforms</p>
                  </div>
                  <span className="layer-tag">Experience</span>
                </article>
                <article className="architecture-layer">
                  <span className="layer-index">02</span>
                  <div>
                    <h2>Cloud systems</h2>
                    <p>Scalable infrastructure and operations</p>
                  </div>
                  <span className="layer-tag">Foundation</span>
                </article>
                <article className="architecture-layer">
                  <span className="layer-index">03</span>
                  <div>
                    <h2>AI & automation</h2>
                    <p>Intelligence embedded into workflows</p>
                  </div>
                  <span className="layer-tag">Acceleration</span>
                </article>
                <article className="architecture-layer">
                  <span className="layer-index">04</span>
                  <div>
                    <h2>Networks & security</h2>
                    <p>Resilient, protected connectivity</p>
                  </div>
                  <span className="layer-tag">Continuity</span>
                </article>
              </div>

              <div className="architecture-flow" aria-label="Admel delivery flow">
                <span>Discover</span>
                <i aria-hidden="true" />
                <span>Design</span>
                <i aria-hidden="true" />
                <span>Build</span>
                <i aria-hidden="true" />
                <span>Operate</span>
              </div>
            </div>
          </div>
          <div className="shell capability-strip">
            <span>Web & SaaS</span>
            <span>Cloud systems</span>
            <span>AI & automation</span>
            <span>Networks & security</span>
          </div>
        </section>

        <section className="section services-preview">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow eyebrow--blue">What we do</p>
                <h2>Technology, working as one.</h2>
              </div>
              <p>
                We connect strategy, software, infrastructure, and ongoing
                support so every part of your technology estate moves in the
                same direction.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="tag-row">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <Link className="section-link" href="/services">
              See all services <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="dark-section">
          <div className="shell dark-grid">
            <div>
              <p className="eyebrow eyebrow--light">How we think</p>
              <h2>We solve for the whole system.</h2>
            </div>
            <div className="principles">
              <article>
                <span>01</span>
                <div>
                  <h3>Business before buzzwords</h3>
                  <p>
                    Every recommendation starts with the outcome you need—not
                    the technology we want to sell.
                  </p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <h3>Built to work together</h3>
                  <p>
                    Products, cloud, data, AI, and networks should strengthen
                    one another, not become isolated projects.
                  </p>
                </div>
              </article>
              <article>
                <span>03</span>
                <div>
                  <h3>Useful from day one</h3>
                  <p>
                    We deliver in clear stages, prove value early, and build
                    foundations that remain useful as you grow.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section founder-preview">
          <div className="shell founder-grid">
            <div>
              <p className="eyebrow eyebrow--blue">Founder-led delivery</p>
              <h2>Senior attention from the first conversation.</h2>
              <p className="founder-copy">
                Admel is led by Mandela Jude-Okeke and Adams Uthman. Together,
                they bring a practical, hands-on approach to solving complex
                technology challenges.
              </p>
              <Link className="text-link" href="/about">
                Meet the leadership <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="founder-monogram">
              <div>
                <span>MJ</span>
                <p>Mandela Jude-Okeke</p>
              </div>
              <div>
                <span>AU</span>
                <p>Adams Uthman</p>
              </div>
            </div>
          </div>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
