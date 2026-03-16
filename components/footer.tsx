import Image from "next/image";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-block">
          <Image
            className="footer-logo"
            src="/images/Logo Mr Insights transparent.png"
            alt="MR INSIGHTS"
            width={220}
            height={220}
          />
          <div>
            <p className="footer-brand">MR INSIGHTS</p>
            <p>Business &amp; Functional Analysis Consulting</p>
          </div>
        </div>
        <div className="footer-links">
          <a
            href="https://www.linkedin.com/in/mathieu-romain-50aa1966/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:mr_insights@outlook.com">mr_insights@outlook.com</a>
        </div>
      </div>
    </footer>
  );
}
