import Icon from '../components/Icon'
import { AUDIENCE } from '../data/content'

// Doc section 9 - who the service is for, as centered cards with
// large circular icon badges.
export default function Audience() {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2>Who It&apos;s For</h2>
        </div>

        <div className="audience-grid" data-reveal-grid>
          {AUDIENCE.map(({ title, text, icon }) => (
            <div className="audience-card" data-reveal key={title}>
              <span className="audience-card__icon" aria-hidden="true">
                <Icon name={icon} size={26} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
