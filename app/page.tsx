import Link from "next/link";
import { SectionIntro } from "../components/section-intro";

const expertiseCards = [
  {
    title: "Analyse business",
    description: "Clarifier les besoins, les priorités et les attentes des parties prenantes.",
    href: "/business-analysis",
    linkLabel: "En savoir plus",
  },
  {
    title: "Analyse fonctionnelle",
    description: "Transformer la complexité en exigences fonctionnelles claires et en livrables utiles.",
    href: "/business-analysis",
    linkLabel: "Voir le détail",
  },
  {
    title: "Gestion des processus",
    description: "Structurer les flux, améliorer la lisibilité et soutenir la cohérence opérationnelle.",
    href: "/methodology",
    linkLabel: "Découvrir l'approche",
  },
  {
    title: "Coordination de projet",
    description: "Soutenir l'alignement, la dynamique et l'exécution entre les équipes métier et IT.",
    href: "/methodology",
    linkLabel: "Explorer la méthode",
  },
];

const processSteps = [
  "Comprendre le contexte",
  "Animer les ateliers",
  "Structurer les exigences",
  "Produire la documentation",
  "Soutenir la livraison",
];

const impactCards = [
  {
    title: "Décisions plus claires",
    description: "Réduire l'ambiguïté et faciliter l'alignement sur les priorités.",
  },
  {
    title: "Documentation structurée",
    description: "Fournir des supports clairs et traçables pour les équipes projet et les parties prenantes.",
  },
  {
    title: "Alignement métier / IT",
    description: "Créer une compréhension plus partagée entre les acteurs de la livraison.",
  },
  {
    title: "Exécution plus fiable",
    description: "Soutenir les projets avec un cadre de travail plus stable et plus lisible.",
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
              <h1>Structurer les besoins métier et faire avancer la transformation.</h1>
              <p className="hero-text home-hero-text">
                J&apos;aide les organisations à clarifier leurs besoins, aligner les
                parties prenantes et transformer la complexité en exigences
                structurées utiles à la livraison.
              </p>
            </div>

            <div className="hero-actions">
              <Link className="button button-primary" href="/contact">
                Me contacter
              </Link>
              <a
                className="button button-secondary"
                href="https://www.linkedin.com/in/mathieu-romain-50aa1966/"
                target="_blank"
                rel="noreferrer"
              >
                Voir LinkedIn
              </a>
            </div>

            <div className="home-hero-metrics" aria-label="Points forts du conseil">
              <article className="home-metric-card">
                <span>01</span>
                <p>Exigences structurées</p>
              </article>
              <article className="home-metric-card">
                <span>02</span>
                <p>Alignement métier / IT</p>
              </article>
              <article className="home-metric-card">
                <span>03</span>
                <p>Soutien à la livraison</p>
              </article>
            </div>
          </div>

          <aside className="home-hero-panel home-hero-panel-compact">
            <div className="home-hero-panel-top">
              <p className="hero-card-label">Positionnement</p>
              <h2>Un accompagnement premium pour les environnements projet complexes.</h2>
              <p>
                Un cadrage plus clair, une documentation plus solide et un chemin
                plus structuré entre le besoin métier et l&apos;exécution.
              </p>
            </div>
            <div className="home-hero-panel-grid">
              <article>
                <strong>Cadrage du besoin</strong>
                <p>Clarifier le périmètre, les attentes et les priorités.</p>
              </article>
              <article>
                <strong>Structure fonctionnelle</strong>
                <p>Transformer la complexité en matière projet exploitable.</p>
              </article>
              <article>
                <strong>Alignement des parties prenantes</strong>
                <p>Soutenir une compréhension partagée entre les équipes.</p>
              </article>
              <article>
                <strong>Soutien à la transformation</strong>
                <p>Apporter de la structure dans des contextes en évolution.</p>
              </article>
            </div>
          </aside>
        </div>
      </section>

      <section className="section home-section consulting-section">
        <div className="container home-section-stack">
          <div className="consulting-section-header">
            <SectionIntro
              eyebrow="Expertises"
              title="Les expertises clés."
              description="Un aperçu synthétique des principaux domaines d'intervention."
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
              eyebrow="Méthode"
              title="Une façon de travailler claire et structurée."
              description="Un processus simple conçu pour soutenir la clarté et la livraison."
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
              eyebrow="Valeur"
              title="Ce que cela apporte à vos projets."
              description="Des bénéfices concrets pour les organisations qui évoluent dans des contextes complexes."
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
            <h2>Échangeons sur vos besoins en analyse business et en transformation.</h2>
            <p>Commençons par une discussion ciblée autour de votre contexte et de vos priorités.</p>
          </div>
          <div className="cta-actions">
            <Link className="button button-primary" href="/contact">
              Me contacter
            </Link>
            <a
              className="button button-secondary"
              href="https://www.linkedin.com/in/mathieu-romain-50aa1966/"
              target="_blank"
              rel="noreferrer"
            >
              Voir LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
