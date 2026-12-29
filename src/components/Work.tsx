import { work } from "../data/work";
import { WorkDiagram } from "./diagrams";

export function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Systems</p>
          <h2 id="work-heading">Selected systems</h2>
          <p className="section-lead">VybeOS, Amazon, and Locbit.</p>
        </div>
        <div className="work-list">
          {work.map((item) => (
            <article className="work-card" key={item.id} id={item.id}>
              <WorkDiagram visual={item.visual} metrics={item.metrics} />
              <div className="work-body">
                <p className="work-meta">
                  <span>{item.org}</span>
                  <span>{item.period}</span>
                </p>
                <h3>{item.title}</h3>
                <p className="work-summary">{item.summary}</p>
                <ul className="tag-list">
                  {item.stack.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
