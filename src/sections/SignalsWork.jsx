import { SIGNAL_STEPS } from '../data/content'

// Doc section 3 - how the signals service works, step by step.
export default function SignalsWork() {
  return (
    <section className="section section--tint" id="signals">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2>How Mirevuno AI Signals Work</h2>
        </div>

        <div className="steps steps--4" data-reveal-grid>
          {SIGNAL_STEPS.map(({ title, text }, i) => (
            <div className="step" data-reveal key={title}>
              <span className="step__num" aria-hidden="true">
                0{i + 1}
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
