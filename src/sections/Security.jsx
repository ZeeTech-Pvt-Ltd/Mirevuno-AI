import Icon from '../components/Icon'
import { SECURITY_FEATURES } from '../data/content'

// Doc section 10 - a white trust bar with four inline items, followed
// by the risk notice and CTA.
export default function Security() {
  return (
    <section className="section" id="security">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2>Security & Transparency</h2>
        </div>

        <div className="security-band" data-reveal>
          {SECURITY_FEATURES.map(({ title, text, icon }) => (
            <div className="security-band__item" key={title}>
              <span className="security-band__icon" aria-hidden="true">
                <Icon name={icon} size={22} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="about-longterm about-longterm--split" data-reveal>
          <strong>Risk notice</strong>
          <p>
            Trading carries risk, and you can lose part or all of the money you invest. Signals
            from Mirevuno AI are guidance only and do not guarantee profits.
          </p>
        </div>

        <div className="about-hero__actions" data-reveal>
          <a className="btn btn--amber" href="#register">
            Start With a Secure Account
          </a>
        </div>
      </div>
    </section>
  )
}
