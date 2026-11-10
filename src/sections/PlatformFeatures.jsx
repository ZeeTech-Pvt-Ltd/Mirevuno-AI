import Icon from '../components/Icon'
import { PLATFORM_FEATURES } from '../data/content'

// Doc section 8 - the first feature gets a full-width dark spotlight
// card; the remaining four sit in a compact card row below it.
export default function PlatformFeatures() {
  const [first, ...rest] = PLATFORM_FEATURES
  return (
    <section className="section section--tint" id="features">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2>Features</h2>
        </div>

        <div className="features-spotlight" data-reveal>
          <span className="features-spotlight__icon" aria-hidden="true">
            <Icon name={first.icon} size={30} />
          </span>
          <div>
            <h3>{first.title}</h3>
            <p>{first.text}</p>
          </div>
        </div>

        <div className="features-mini" data-reveal-grid>
          {rest.map(({ title, text, icon }) => (
            <div className="features-mini__card" data-reveal key={title}>
              <span className="features-mini__icon" aria-hidden="true">
                <Icon name={icon} size={22} />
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
