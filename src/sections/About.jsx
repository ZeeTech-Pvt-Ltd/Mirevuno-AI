// Doc section 2 - definition card with the new-trader questions
// highlighted in a dark aside panel.
export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-what" data-reveal>
          <div className="about-what__lead">
            <h2>What Is Mirevuno AI?</h2>
            <p>
              Mirevuno AI is a trading signals service that monitors the crypto, forex, stock and
              commodity markets and delivers ready-to-act buy and sell alerts, each with an entry
              price, stop-loss, take-profit target and a short explanation, while you keep complete
              control over whether and when to trade.
            </p>
          </div>

          <div className="about-what__aside">
            <p>
              Most new traders struggle with two questions: <em>when should I get in</em>, and{' '}
              <em>when should I get out?</em> Mirevuno AI answers both for every trade idea it
              sends. Each alert also explains the thinking behind it, so you build real market
              knowledge with every trade instead of just copying numbers.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
