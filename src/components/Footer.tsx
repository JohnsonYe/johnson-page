import { site } from "../data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>
          {site.name}, {site.location}
        </p>
        <p>{site.domain}</p>
      </div>
    </footer>
  );
}
