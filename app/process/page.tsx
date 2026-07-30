import type { Metadata } from "next";
import { CallToAction, Footer, Header, PageHero } from "../components";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "See how Admel turns technology challenges into clear, useful, and scalable solutions.",
  alternates: { canonical: "/process" },
};

const phases = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn how the business works, where friction lives, and what a successful outcome genuinely looks like.",
    output: "Shared priorities and a clear problem statement",
  },
  {
    number: "02",
    title: "Shape",
    description:
      "We turn the challenge into a practical roadmap, aligning scope, architecture, experience, timing, and risk.",
    output: "Solution blueprint and delivery plan",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We work in visible stages, sharing progress early and validating the solution with the people who will use it.",
    output: "Working, tested technology",
  },
  {
    number: "04",
    title: "Strengthen",
    description:
      "After launch, we measure, support, secure, and improve the system so its value compounds over time.",
    output: "Ongoing performance and improvement",
  },
];

export default function ProcessPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Our process"
          title="Clear thinking. Visible progress. Lasting value."
          description="A practical delivery model that keeps business goals, users, and technology aligned from the first conversation."
        />

        <section className="section process-section">
          <div className="shell process-list">
            {phases.map((phase) => (
              <article className="process-row" key={phase.number}>
                <span className="process-number">{phase.number}</span>
                <h2>{phase.title}</h2>
                <p>{phase.description}</p>
                <div className="process-output">
                  <span>Outcome</span>
                  <strong>{phase.output}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section collaboration-section">
          <div className="shell collaboration-grid">
            <div>
              <p className="eyebrow eyebrow--blue">Working together</p>
              <h2>No black boxes. No unnecessary complexity.</h2>
            </div>
            <div className="collaboration-points">
              <p>
                <strong>Direct communication.</strong> You know what is
                happening, why it matters, and what comes next.
              </p>
              <p>
                <strong>Decisions with context.</strong> Tradeoffs are made
                visible, so speed never comes at the cost of trust.
              </p>
              <p>
                <strong>Ownership that lasts.</strong> Documentation, knowledge,
                and control stay with your organization.
              </p>
            </div>
          </div>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
