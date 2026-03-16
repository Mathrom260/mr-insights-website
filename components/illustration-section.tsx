import Image from "next/image";

type IllustrationSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

export function IllustrationSection({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
}: IllustrationSectionProps) {
  return (
    <section className="illustration-section">
      <div className="illustration-section-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="illustration-section-description">{description}</p>
      </div>
      <div className="illustration-section-visual">
        <div className="illustration-image">
          <div className="illustration-bg" />
          <div className="illustration-section-frame">
            <Image
              className="illustration-section-image"
              src={imageSrc}
              alt={imageAlt}
              width={420}
              height={320}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
