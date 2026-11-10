// Doc section 13 - closing conversion panel on the violet gradient,
// above the footer.
export default function FinalCta() {
  return (
    <section className="section section--tight" id="register-final">
      <div className="container">
        <div className="cta-final" data-reveal>
          <div>
            <h2>
              Your Next Trade Deserves <span className="accent">a Plan</span>
            </h2>
            <p className="cta-final__sub">
              Open your Mirevuno AI account today and get clear, explained trade ideas while you
              stay in full control of every decision.
            </p>

            <div className="cta-final__actions">
              <a className="btn btn--amber" href="#register">
                Get Started Free
              </a>
            </div>
            <p className="cta-final__micro">Takes 2 minutes · Free to sign up</p>
          </div>
        </div>
      </div>
    </section>
  )
}
