import Icon from '../components/Icon'
import { HIGHLIGHTS } from '../data/content'

// Doc section 4 - the four quick highlights, in one card row.
export default function Highlights() {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2>Quick Highlights</h2>
        </div>

        <div className="about-values-grid" data-reveal-grid>
          {HIGHLIGHTS.map(({ title, text, icon }) => (
            <div className="benefit" data-reveal key={title}>
              <span className="benefit__icon" aria-hidden="true">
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
