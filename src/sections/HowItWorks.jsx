import { STEPS } from '../data/content'

// Doc section 6 - getting started as a horizontal timeline with
// numbered dots on a dashed connector line.
export default function HowItWorks() {
  return (
    <section className="section section--tint" id="how-it-works">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2>Start Trading in 4 Quick Steps</h2>
        </div>

        <div className="timeline" data-reveal-grid>
          {STEPS.map(({ title, text }, i) => (
            <div className="timeline__item" data-reveal key={title}>
              <span className="timeline__dot" aria-hidden="true">
                0{i + 1}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="about-hero__actions" data-reveal>
          <a className="btn btn--amber" href="#register">
            Create My Account
          </a>
        </div>
      </div>
    </section>
  )
}
