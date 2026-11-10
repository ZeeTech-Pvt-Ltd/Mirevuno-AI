import Icon from '../components/Icon'
import { MARKETS } from '../data/content'

// Doc section 7 - the four covered markets on a violet gradient band
// with divided columns.
export default function Markets() {
  return (
    <section className="section section--tight" id="markets">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2>Markets</h2>
        </div>

        <div className="markets-band" data-reveal>
          {MARKETS.map(({ title, text, icon }) => (
            <div className="markets-band__item" key={title}>
              <span className="markets-band__icon" aria-hidden="true">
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
