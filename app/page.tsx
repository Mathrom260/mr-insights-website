import Link from "next/link";
import { SectionIntro } from "../components/section-intro";

const expertiseCards = [
  {
    title: "Business Analysis",
    description: "Clarify business needs, priorities, and stakeholder expectations.",
    href: "/business-analysis",
    linkLabel: "Learn more",
  },
  {
    title: "Functional Analysis",
    description: "Translate complexity into clear functional requirements and usable deliverables.",
    href: "/business-analysis",
    linkLabel: "View details",
  },
  {
    title: "Business Process Management",
    description: "Structure flows, improve visibility, and support operational consistency.",
    href: "/methodology",
    linkLabel: "See approach",
  },
  {
    title: "Project Coordination",
    description: "Support alignment, momentum, and delivery across business and IT teams.",
    href: "/methodology",
    linkLabel: "Explore method",
  },
];

const processSteps = [
  "Understand the context",
  "Facilitate workshops",
  "Structure requirements",
  "Produce documentation",
  "Support delivery",
];

const impactCards = [
  {
    title: "Stronger decision clarity",
    description: "Reduce ambiguity and make priorities easier to align.",
  },
  {
    title: "Structured documentation",
    description: "Provide clear, traceable material for project teams and stakeholders.",
  },
  {
    title: "Business / IT alignment",
    description: "Create a more shared understanding between delivery actors.",
  },
  {
    title: "Confidence in execution",
    description: "Support projects with a more stable and readable working framework.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero home-hero consulting-homepage">
        <div className="container home-hero-shell">
          <div className="home-hero-copy home-hero-copy-clean">
            <div className="home-hero-heading">
              <p className="hero-kicker">Senior Business &amp; Functional Analyst</p>
              <h1>Structure business needs and move transformation forward.</h1>
              <p className="hero-text home-hero-text">
                I help organisations clarify needs, align stakeholders, and turn
                complexity into structured requirements that support delivery.
              </p>
            </div>

            <div className="hero-actions">
              <Link className="button button-primary" href="/contact">
                Contact me
              </Link>
              <a
                className="button button-secondary"
                href="https://www.linkedin.com/in/mathieu-romain-50aa1966/"
                target="_blank"
                rel="noreferrer"
              >
                View LinkedIn
              </a>
            </div>

            <div className="home-hero-metrics" aria-label="Consulting highlights">
              <article className="home-metric-card">
                <span>01</span>
                <p>Structured requirements</p>
              </article>
              <article className="home-metric-card">
                <span>02</span>
                <p>Business / IT alignment</p>
              </article>
              <article className="home-metric-card">
                <span>03</span>
                <p>Delivery support</p>
              </article>
            </div>
          </div>

          <aside className="home-hero-panel home-hero-panel-compact">
            <div className="home-hero-panel-top">
              <p className="hero-card-label">Positioning</p>
              <h2>Premium consulting support for complex delivery environments.</h2>
              <p>
                Clear framing, stronger documentation, and a more structured path
                from business need to execution.
              </p>
            </div>
            <div className="home-hero-panel-grid">
              <article>
                <strong>Need framing</strong>
                <p>Clarify scope, expectations, and priorities.</p>
              </article>
              <article>
                <strong>Functional structure</strong>
                <p>Turn complexity into usable project material.</p>
              </article>
              <article>
                <strong>Stakeholder alignment</strong>
                <p>Support shared understanding across teams.</p>
              </article>
              <article>
                <strong>Transformation support</strong>
                <p>Provide structure in evolving environments.</p>
              </article>
            </div>
          </aside>
        </div>
      </section>

      <section className="section home-section consulting-section">
        <div className="container home-section-stack">
          <div className="consulting-section-header">
            <SectionIntro
              eyebrow="Expertise"
              title="Core consulting expertise."
              description="A concise overview of the main intervention areas."
            />
          </div>

          <div className="consulting-card-grid consulting-card-grid-four">
            {expertiseCards.map((item) => (
              <article className="service-card consulting-overview-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link className="text-link" href={item.href}>
                  {item.linkLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted home-section consulting-section">
        <div className="container home-section-stack">
          <div className="consulting-section-header">
            <SectionIntro
              eyebrow="Process"
              title="A clear way of working."
              description="A simple consulting process designed to support clarity and delivery."
            />
          </div>

          <div className="consulting-process-grid consulting-process-grid-horizontal">
            {processSteps.map((step, index) => (
              <article className="step-card consulting-process-card" key={step}>
                <span className="step-index">0{index + 1}</span>
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-section consulting-section">
        <div className="container home-section-stack">
          <div className="consulting-section-header">
            <SectionIntro
              eyebrow="Value / Impact"
              title="What this brings to your projects."
              description="Short, practical outcomes for organisations working in complex contexts."
            />
          </div>

          <div className="consulting-card-grid">
            {impactCards.map((item, index) => (
              <article className="feature-card consulting-credibility-card" key={item.title}>
                <span className="consulting-card-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section consulting-contact-section">
        <div className="container cta-panel consulting-cta-panel">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Discuss your business analysis and transformation needs.</h2>
            <p>Let&apos;s start with a focused conversation about your context and priorities.</p>
          </div>
          <div className="cta-actions">
            <Link className="button button-primary" href="/contact">
              Contact me
            </Link>
            <a
              className="button button-secondary"
              href="https://www.linkedin.com/in/mathieu-romain-50aa1966/"
              target="_blank"
              rel="noreferrer"
            >
              View LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
