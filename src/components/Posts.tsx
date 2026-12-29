import { posts } from "../data/posts";

export function Posts() {
  if (posts.length === 0) return null;

  return (
    <section className="section" id="writing">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Writing</p>
          <h2>Notes</h2>
        </div>
        <div className="work-list">
          {posts.map((post) => (
            <article className="work-card" key={post.slug} id={post.slug}>
              <div className="work-body">
                <p className="work-meta">
                  <span>{post.date}</span>
                </p>
                <h3>{post.title}</h3>
                <p className="work-summary">{post.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
