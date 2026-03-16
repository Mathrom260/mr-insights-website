import { ContactForm } from "../../components/contact-form";
import { PageHeader } from "../../components/page-header";
import { PageSection } from "../../components/page-section";

export default function ContactPage() {
  return (
    <PageSection>
      <PageHeader
        eyebrow="Contact"
        title="Contactez MR INSIGHTS"
        description="Si vous souhaitez échanger sur un besoin en Business Analysis, Functional Analysis ou structuration documentaire, je vous invite à me contacter."
        panelLabel="Disponibilité"
        panelTitle="Un premier échange simple, clair et orienté besoin."
        panelText="L'objectif du contact est de comprendre votre contexte, vos enjeux et la manière dont je peux apporter de la structure et de la clarté."
      />

      <div className="page-contact-grid">
        <article className="list-card page-list-card page-contact-card">
          <p className="home-card-label">Prendre contact</p>
          <h3>Échanger sur vos besoins et vos enjeux projet</h3>
          <p>
            Je suis disponible pour discuter de vos besoins, de vos enjeux
            projet et de la manière dont je peux apporter structure, clarté
            et qualité documentaire.
          </p>
          <ul>
            <li>
              Email :{" "}
              <a href="mailto:mr_insights@outlook.com">mr_insights@outlook.com</a>
            </li>
            <li>
              LinkedIn :{" "}
              <a
                href="https://www.linkedin.com/in/mathieu-romain-50aa1966/"
                target="_blank"
                rel="noreferrer"
              >
                Voir le profil
              </a>
            </li>
          </ul>
        </article>
        <ContactForm />
      </div>
    </PageSection>
  );
}
