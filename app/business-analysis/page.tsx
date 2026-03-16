import { PageHeader } from "../../components/page-header";
import { PageSection } from "../../components/page-section";

const topics = [
  "Analyse des besoins et clarification des attentes",
  "Animation d'ateliers avec les parties prenantes",
  "Structuration et formalisation des besoins métier",
  "Documentation rigoureuse des exigences",
  "Rédaction de spécifications fonctionnelles",
  "Recherche de clarté, cohérence et traçabilité",
];

const valuePoints = [
  {
    title: "Clarifier les priorités",
    description:
      "Faire émerger l'essentiel, hiérarchiser les attentes et donner un cadre plus lisible au besoin.",
  },
  {
    title: "Structurer les exigences",
    description:
      "Transformer un ensemble d'informations parfois dispersées en exigences cohérentes et exploitables.",
  },
  {
    title: "Faciliter la décision",
    description:
      "Soutenir les arbitrages grâce à des livrables plus clairs, mieux formalisés et plus directement utilisables.",
  },
];

export default function BusinessAnalysisPage() {
  return (
    <PageSection>
      <PageHeader
        eyebrow="Analyse business"
        title="J'aide à transformer des besoins complexes en exigences claires et exploitables."
        description="Mon travail consiste à créer un cadre structuré autour du besoin afin de faciliter la compréhension, la décision et la mise en oeuvre."
        panelLabel="Positionnement"
        panelTitle="Une intervention orientée clarté, structure et qualité documentaire."
        panelText="L'objectif reste constant : rendre le besoin plus lisible, mieux partagé et plus utile à la progression du projet."
      />

      <div className="page-content-grid">
        <article className="page-lead-card">
          <p className="home-card-label">Approche</p>
          <h3>Un travail en amont et tout au long du projet.</h3>
          <p>
            J&apos;interviens en amont et au fil du projet pour faire émerger les
            attentes, clarifier les priorités et produire des livrables utiles
            pour les équipes métier comme pour les équipes IT.
          </p>
          <p>
            La qualité de la documentation est un point fort central de mon
            approche. Je veille à ce que les exigences soient structurées,
            compréhensibles et suffisamment précises pour soutenir le travail
            des équipes projet et limiter les zones d&apos;ambiguïté.
          </p>
        </article>

        <div className="page-card-stack">
          <div className="page-mini-grid">
            {valuePoints.map((item) => (
              <article className="feature-card page-feature-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <article className="list-card page-list-card">
            <p className="home-card-label">Interventions</p>
            <h3>Je peux notamment intervenir sur</h3>
            <ul>
              {topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </PageSection>
  );
}
