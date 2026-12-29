import { site } from "../data/site";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading">
      <div className="wrap contact-inner">
        <div className="section-head">
          <p className="kicker">Contact</p>
          <h2 id="contact-heading">Get in touch</h2>
          <p className="section-lead">
            Email is the fastest path. The resume is the current one-page PDF.
          </p>
        </div>
        <div className="contact-actions">
          <a className="btn btn-primary" href={`mailto:${site.email}`}>
            <MailIcon className="btn-icon" />
            {site.email}
          </a>
          <a className="btn" href={site.phoneHref}>
            {site.phone}
          </a>
          <a className="btn" href={site.github} target="_blank" rel="noreferrer">
            <GitHubIcon className="btn-icon" />
            GitHub
          </a>
          <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon className="btn-icon" />
            LinkedIn
          </a>
          <a className="btn" href={site.resumePath} download={site.resumeFileName}>
            <DownloadIcon className="btn-icon" />
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
