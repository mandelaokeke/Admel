import type { Metadata } from "next";
import { Footer, Header } from "../components";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Start a conversation with Admel about your web, cloud, AI, SaaS, networking, or IT challenge.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Header dark />
      <main className="contact-main">
        <section className="contact-hero">
          <div className="shell contact-grid">
            <div>
              <p className="eyebrow eyebrow--light">Start a project</p>
              <h1>Tell us what you&apos;re trying to move forward.</h1>
              <p>
                A new product, a stubborn technology problem, or a bigger idea
                that needs shaping—we&apos;re ready to listen.
              </p>
              <div className="contact-direct">
                <a href="mailto:admeltech@gmail.com">
                  <span>Email</span>
                  admeltech@gmail.com
                </a>
                <a href="tel:+2348116910807">
                  <span>Phone</span>
                  +234 811 691 0807
                </a>
              </div>
            </div>
            <div className="contact-card">
              <p className="contact-card-label">Project enquiry</p>
              <h2>Give us the useful context.</h2>
              <p>
                Share the challenge, the outcome you need, and where things
                stand today. We&apos;ll take it from there.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
        <section className="contact-expectations">
          <div className="shell">
            <p className="eyebrow eyebrow--blue">What to bring</p>
            <div className="expectation-grid">
              <article>
                <span>01</span>
                <h3>The challenge</h3>
                <p>What is not working, or what new opportunity do you see?</p>
              </article>
              <article>
                <span>02</span>
                <h3>The outcome</h3>
                <p>What should be different when the work is successful?</p>
              </article>
              <article>
                <span>03</span>
                <h3>The context</h3>
                <p>Who is involved, what exists today, and what matters most?</p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
