import { site } from "../data/site";
import { Avatar } from "./Avatar";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="kicker">{site.location}</p>
            <h1 id="hero-name">{site.name}</h1>
            <p className="hero-role">{site.role}</p>
            <p className="hero-lede">{site.lede}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={site.resumePath} download={site.resumeFileName}>
                <DownloadIcon className="btn-icon" />
                Download Resume
              </a>
              <a className="btn" href={site.github} target="_blank" rel="noreferrer">
                <GitHubIcon className="btn-icon" />
                GitHub
              </a>
              <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon className="btn-icon" />
                LinkedIn
              </a>
              <a className="btn" href={`mailto:${site.email}`}>
                <MailIcon className="btn-icon" />
                Email
              </a>
            </div>
          </div>
          <Avatar />
        </div>
        <ul className="impact" aria-label="Selected results">
          {site.impact.map((item) => (
            <li key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
