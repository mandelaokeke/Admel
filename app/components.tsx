import Image from "next/image";
import Link from "next/link";

export const services = [
  {
    number: "01",
    title: "Web & digital products",
    description:
      "High-performing websites, portals, and applications built around real business goals.",
    tags: ["Websites", "Web apps", "E-commerce"],
  },
  {
    number: "02",
    title: "Cloud & infrastructure",
    description:
      "Cloud environments that are secure, resilient, observable, and ready to scale.",
    tags: ["Cloud", "DevOps", "Migration"],
  },
  {
    number: "03",
    title: "AI & automation",
    description:
      "Practical AI systems and automations that remove friction from everyday operations.",
    tags: ["AI agents", "Workflows", "Integration"],
  },
  {
    number: "04",
    title: "SaaS engineering",
    description:
      "From product strategy to dependable software, we turn strong ideas into usable platforms.",
    tags: ["MVPs", "APIs", "Platforms"],
  },
  {
    number: "05",
    title: "Networks & security",
    description:
      "Connected, protected infrastructure designed for how modern teams actually work.",
    tags: ["Networking", "Security", "Support"],
  },
  {
    number: "06",
    title: "IT advisory",
    description:
      "Clear technical direction that connects investment, delivery, and long-term value.",
    tags: ["Strategy", "Architecture", "Audit"],
  },
];

const navItems = [
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "Company" },
];

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link className="logo" href="/" aria-label="Admel home">
      <Image
        src={dark ? "/admel-logo-dark.png" : "/admel-logo-light.png"}
        alt="Admel — Driving Innovation, Delivering IT Solutions"
        width={300}
        height={90}
        priority
      />
    </Link>
  );
}

export function Header({ dark = false }: { dark?: boolean }) {
  return (
    <header className={`site-header ${dark ? "site-header--dark" : ""}`}>
      <div className="shell header-inner">
        <Logo dark={dark} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className={`header-cta ${dark ? "header-cta--dark" : ""}`} href="/contact">
          Start a project <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Logo dark />
            <p className="footer-statement">
              Technology that moves
              <br />
              your business forward.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <p className="footer-label">Explore</p>
              <Link href="/services">Services</Link>
              <Link href="/process">Process</Link>
              <Link href="/about">Company</Link>
            </div>
            <div>
              <p className="footer-label">Connect</p>
              <Link href="/contact">Start a project</Link>
              <a href="mailto:admeltech@gmail.com">admeltech@gmail.com</a>
              <a href="tel:+2348116910807">+234 811 691 0807</a>
              <span>LinkedIn · coming soon</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Admel. All rights reserved.</span>
          <span>Driving Innovation, Delivering IT Solutions</span>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-hero">
      <div className="shell">
        <p className="eyebrow eyebrow--blue">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-copy">{description}</p>
      </div>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="cta-section">
      <div className="shell">
        <div className="cta-card">
          <p className="eyebrow eyebrow--light">Let&apos;s build what&apos;s next</p>
          <h2>Have a technology challenge? Bring it to us.</h2>
          <Link className="button button--light" href="/contact">
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
