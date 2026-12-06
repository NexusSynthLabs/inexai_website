import { Icon } from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { POSTS } from '@/lib/content';

export default function Research() {
  return (
    <section className="section" id="research">
      <div className="container">
        <Reveal className="section-head section-head--row">
          <div>
            <p className="eyebrow">
              <span className="num">07</span>RESEARCH
            </p>
            <h2 className="display">Research &amp; insights</h2>
          </div>
          {/* Placeholder link: point this at the real articles index */}
          <a className="link-arrow" href="#">
            All articles
            <Icon name="i-arrow" />
          </a>
        </Reveal>
        <div className="posts">
          {POSTS.map((p, i) => (
            <Reveal as="a" className="post" href="#" delay={i ? i * 0.08 : undefined} key={p.title}>
              <div className={`post__cover post__cover--${i + 1}`} aria-hidden="true">
                <span>{p.cover}</span>
              </div>
              <div className="post__body">
                <p className="post__meta">
                  <span className="tag">{p.tag}</span>
                  <time dateTime={p.datetime}>{p.date}</time>
                </p>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
