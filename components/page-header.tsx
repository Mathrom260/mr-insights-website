import Image from "next/image";
import { SectionIntro } from "./section-intro";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  panelLabel: string;
  panelTitle: string;
  panelText: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  panelLabel,
  panelTitle,
  panelText,
  imageSrc,
  imageAlt = "",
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
      {imageSrc ? (
        <aside className="page-header-visual">
          <div className="page-header-visual-frame">
            <Image
              className="page-header-image"
              src={imageSrc}
              alt={imageAlt}
              width={1200}
              height={900}
              priority
            />
          </div>
          <div className="page-header-panel page-header-panel-floating">
            <p className="home-card-label">{panelLabel}</p>
            <h3>{panelTitle}</h3>
            <p>{panelText}</p>
          </div>
        </aside>
      ) : (
        <aside className="page-header-panel">
          <p className="home-card-label">{panelLabel}</p>
          <h3>{panelTitle}</h3>
          <p>{panelText}</p>
        </aside>
      )}
    </div>
  );
}
