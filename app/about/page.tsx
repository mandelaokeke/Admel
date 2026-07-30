import type { Metadata } from "next";
import { CallToAction, Footer, Header, PageHero } from "../components";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Meet Admel, a founder-led IT solutions company built to make technology clearer, more useful, and more connected.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="About Admel"
          title="Built for organizations with somewhere to go."
          description="Admel exists to make ambitious technology feel clear, connected, and achievable."
        />

        <section className="section story-section">
          <div className="shell story-grid">
            <p className="story-lead">
              We believe the best technology partners understand more than
              technology.
            </p>
            <div className="story-copy">
              <p>
                Organizations rarely struggle because they lack tools. They
                struggle because those tools, systems, and decisions do not work
                together.
              </p>
              <p>
                Admel was founded to close that gap. We combine business
                thinking with hands-on engineering across software, cloud, AI,
                networks, and the wider IT environment.
              </p>
              <p>
                The result is technology with a clear purpose: helping people
                work better, helping operations run stronger, and helping
                businesses move forward with confidence.
              </p>
            </div>
          </div>
        </section>

        <section className="values-section">
          <div className="shell">
            <div className="section-heading section-heading--light">
              <div>
                <p className="eyebrow eyebrow--light">What guides us</p>
                <h2>Useful values, practiced daily.</h2>
              </div>
            </div>
            <div className="value-grid">
              <article>
                <span>01</span>
                <h3>Clarity</h3>
                <p>Make complex things understandable and decisions easier.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Ownership</h3>
                <p>Treat the outcome as our responsibility, not just the task.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Craft</h3>
                <p>Build thoughtfully, test carefully, and sweat what matters.</p>
              </article>
              <article>
                <span>04</span>
                <h3>Momentum</h3>
                <p>Turn good thinking into visible progress and lasting value.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section leadership-section">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow eyebrow--blue">Leadership</p>
                <h2>Founder-led. Outcome-focused.</h2>
              </div>
              <p>
                Direct senior involvement keeps ideas, decisions, and delivery
                closely connected.
              </p>
            </div>
            <div className="leader-grid">
              <article className="leader-card">
                <div className="leader-portrait">MJ</div>
                <div>
                  <h3>Mandela Jude-Okeke</h3>
                  <p className="leader-role">Co-founder</p>
                  <p>
                    Focused on turning technology ambition into clear strategy,
                    strong digital products, and measurable business progress.
                  </p>
                </div>
              </article>
              <article className="leader-card">
                <div className="leader-portrait">AU</div>
                <div>
                  <h3>Adams Uthman</h3>
                  <p className="leader-role">Co-founder</p>
                  <p>
                    Focused on dependable engineering, connected infrastructure,
                    and technology solutions built for real-world operations.
                  </p>
                </div>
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
