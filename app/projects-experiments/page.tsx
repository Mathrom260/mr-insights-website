import { PageHeader } from "../../components/page-header";
import { PageSection } from "../../components/page-section";

const explorations = [
  {
    title: "Agents IA",
    description:
      "J'explore la manière dont des agents IA peuvent soutenir la structuration de l'information, l'assistance documentaire et certains workflows de travail.",
  },
  {
    title: "Outils d'automatisation",
    description:
      "Je m'intéresse aux outils d'automatisation capables d'améliorer la fluidité de tâches répétitives et de renforcer l'efficacité opérationnelle.",
  },
  {
    title: "Workflows digitaux",
    description:
      "J'expérimente des approches de circulation de l'information et de formalisation numérique pour mieux connecter besoins, actions et livrables.",
  },
  {
    title: "Nouvelles technologies",
    description:
      "Cette veille appliquée me permet d'observer les usages émergents et d'identifier des pistes pertinentes, sans les présenter comme coeur de service.",
  },
];

export default function ProjectsExperimentsPage() {
  return (
    <PageSection>
      <PageHeader
        eyebrow="Projects / Experiments"
        title="Un espace d'exploration autour de l'innovation et des nouveaux usages."
        description="En parallèle de mon activité principale en Business et Functional Analysis, je mène une veille active et des expérimentations ciblées sur certains sujets technologiques."
        panelLabel="Lecture"
        panelTitle="Une démarche complémentaire au positionnement principal."
        panelText="Cette veille nourrit la réflexion, ouvre de nouvelles pistes et prolonge une curiosité appliquée autour des usages émergents."
      />

      <div className="page-content-grid page-content-grid-wide">
        <article className="page-lead-card">
          <p className="home-card-label">Contexte</p>
          <h3>Une dynamique d'exploration, sans changer le coeur du positionnement.</h3>
          <p>
            Cette page reflète une dynamique d&apos;exploration. Elle ne remplace
            pas mon positionnement principal, mais montre mon intérêt pour des
            approches complémentaires liées à l&apos;IA, à l&apos;automatisation et aux
            workflows digitaux.
          </p>
        </article>

        <div className="page-card-grid">
          {explorations.map((item) => (
            <article className="service-card page-service-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
