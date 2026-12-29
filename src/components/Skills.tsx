import { skills } from "../data/skills";

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Focus</p>
          <h2 id="skills-heading">Technical focus</h2>
        </div>
        <div className="skill-grid">
          {skills.map((group) => (
            <article className="skill-card" key={group.id}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
