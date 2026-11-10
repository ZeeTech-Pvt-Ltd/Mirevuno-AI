import Icon from '../components/Icon'
import RegistrationForm from '../components/RegistrationForm'

// Doc section 1 - hero with headline, sub, microcopy pills and the form.
const HIGHLIGHTS = ['Set up in minutes', 'Transparent costs', 'Your information stays secure']

export default function Hero() {
  return (
    <section className="hero hero--split" id="register">
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />
      <div className="hero__blob hero__blob--3" aria-hidden="true" />

      <div className="container hero__inner">
        <div>
          <h1>Make Every Trade a Planned Move With Mirevuno AI</h1>

          <p className="hero__sub">
            Stop guessing where the market is heading. Mirevuno AI sends you well-researched trade
            ideas with clear entry and exit points, so you can trade with a plan from your very
            first day.
          </p>

          <div className="hero__points">
            {HIGHLIGHTS.map((point) => (
              <span className="hero__point" key={point}>
                <Icon name="check" size={16} strokeWidth={2.5} />
                {point}
              </span>
            ))}
          </div>

          <div className="hero__cta">
            <a className="btn btn--amber" href="#hero-form">
              Open Your Free Account
            </a>
          </div>
        </div>

        <div className="hero__form" id="hero-form">
          <RegistrationForm idPrefix="hero" title="Open Your Free Account" />
        </div>
      </div>
    </section>
  )
}
