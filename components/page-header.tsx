import { SectionIntro } from "./section-intro";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  panelLabel: string;
  panelTitle: string;
  panelText: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  panelLabel,
  panelTitle,
  panelText,
}: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="page-header-main">
        <SectionIntro
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      </div>
      <aside className="page-header-panel">
        <p className="home-card-label">{panelLabel}</p>
        <h3>{panelTitle}</h3>
        <p>{panelText}</p>
      </aside>
    </div>
  );
}
