import Image from "next/image";
import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/business-analysis", label: "Business Analysis" },
  { href: "/methodology", label: "Methodology" },
  { href: "/projects-experiments", label: "Projects / Experiments" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/">
          <Image
            className="brand-logo"
            src="/images/Logo Mr Insights transparent.png"
            alt="MR INSIGHTS"
            width={220}
            height={220}
            priority
          />
          <span className="brand-text">
            <strong>MR INSIGHTS</strong>
            <small>Business &amp; Functional Analysis Consulting</small>
          </span>
        </Link>
        <nav className="nav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
