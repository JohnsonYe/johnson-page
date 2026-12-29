import { education, experience } from "../data/experience";

function Timeline({ items }: { items: typeof experience }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li className="timeline-item" key={item.id}>
          <span className="timeline-mark" aria-hidden="true" />
          <div className="timeline-body">
            <div className="timeline-top">
              <h3>{item.org}</h3>
              <p className="timeline-period">{item.period}</p>
            </div>
            <p className="timeline-title">{item.title}</p>
            {item.bullets.length > 0 ? (
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Career</p>
          <h2 id="experience-heading">Experience</h2>
        </div>
        <Timeline items={experience} />
        <div className="section-head education-head">
          <p className="kicker">Education</p>
          <h2 id="education-heading">Education</h2>
        </div>
        <Timeline items={education} />
      </div>
    </section>
  );
}
