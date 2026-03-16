import { PageHeader } from "../../components/page-header";
import { PageSection } from "../../components/page-section";

const deliverables = [
  "Business requirements",
  "Functional specifications",
  "Structured documentation",
  "Process descriptions",
];

const phases = [
  {
    title: "Comprendre le contexte métier",
    description:
      "Je commence par clarifier les objectifs, le périmètre, les enjeux et les contraintes afin de construire une base de travail solide.",
  },
  {
    title: "Organiser et faciliter les workshops",
    description:
      "Je prépare et anime des échanges utiles pour faire émerger les besoins, structurer les décisions et aligner les parties prenantes.",
  },
  {
    title: "Analyser et structurer les besoins",
    description:
      "Je consolide les informations collectées, j'identifie les zones d'ambiguïté et je transforme le besoin en exigences claires.",
  },
  {
    title: "Produire une documentation exploitable",
    description:
      "Je formalise des livrables cohérents et lisibles qui servent de base de référence au projet.",
  },
  {
    title: "Soutenir les équipes projet",
    description:
      "Je reste disponible pour clarifier, ajuster et soutenir la coordination lorsque cela aide la progression du delivery.",
  },
];

export default function MethodologyPage() {
  return (
    <PageSection>
      <PageHeader
        eyebrow="Méthodologie"
        title="Une méthode claire pour sécuriser l'analyse et la documentation."
        description="Je privilégie une démarche structurée qui renforce la compréhension du besoin, la qualité documentaire et la fluidité de collaboration au sein des projets."
        panelLabel="Cadre de travail"
        panelTitle="Une progression structurée, lisible et orientée exécution."
        panelText="Chaque étape vise à renforcer la compréhension commune, réduire l'ambiguïté et soutenir la qualité des livrables."
      />

      <div className="page-methodology-grid">
        {phases.map((phase, index) => (
          <article className="step-card page-step-card" key={phase.title}>
            <span className="step-index">0{index + 1}</span>
            <h3>{phase.title}</h3>
            <p>{phase.description}</p>
          </article>
        ))}
      </div>

      <div className="deliverables-panel page-deliverables-panel">
        <div>
          <p className="home-card-label">Livrables</p>
          <h2>Livrables fréquemment produits</h2>
        </div>
        <div className="deliverables-list">
          {deliverables.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
