import { site } from "../data/site";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark">{site.monogram}</span>
          <span className="brand-name">{site.name}</span>
        </a>
        <nav className="nav" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="nav-resume" href={site.resumePath} download={site.resumeFileName}>
            Resume
          </a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
