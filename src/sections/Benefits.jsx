import Icon from '../components/Icon'
import { WHY_CHOOSE_US } from '../data/content'

// Doc section 5 - why choose us: a 2x2 grid of equal-width cards,
// with a join CTA below.
export default function Benefits() {
  return (
    <section className="section" id="benefits">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2>Why Choose Us</h2>
        </div>

        <div className="bento bento--2x2" data-reveal-grid>
          {WHY_CHOOSE_US.map(({ title, text, icon }) => (
            <div className="benefit" data-reveal key={title}>
              <span className="benefit__icon" aria-hidden="true">
                <Icon name={icon} size={24} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="about-hero__actions" data-reveal>
          <a className="btn btn--amber" href="#register">
            Join Mirevuno AI Now
          </a>
        </div>
      </div>
    </section>
  )
}
