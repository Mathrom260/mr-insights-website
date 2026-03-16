import { ReactNode } from "react";

type PageSectionProps = {
  children: ReactNode;
  className?: string;
};

export function PageSection({ children, className = "" }: PageSectionProps) {
  const classes = ["section", "page-section", "aligned-page-section", className]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      <div className="container">{children}</div>
    </section>
  );
}
