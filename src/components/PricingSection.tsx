import { scrollToSection } from '../lib/marketing'

const PricingSection = () => {
  return (
    <section id="pricing-section" className="mkt-section mkt-pricing">
      <div className="mkt-wrap mkt-pricing__grid">
        <div className="mkt-pricing__copy" data-reveal>
          <p className="mkt-kicker">Pricing</p>
          <h2>Straightforward monthly lessons.</h2>
          <p>
            One monthly rate covers the lesson schedule. The details are listed here so families
            and students can decide without guessing.
          </p>
          <ul>
            <li>Four 30-minute lessons, or five depending on the month</li>
            <li>Private instruction for all ages and skill levels</li>
            <li>Lessons in Claremore and Tulsa</li>
          </ul>
        </div>

        <div className="mkt-pricing__panel" data-reveal>
          <p className="mkt-pricing__label">Monthly drum lessons</p>
          <p className="mkt-pricing__amount">
            <span>$100</span>
            <em>per month</em>
          </p>
          <p className="mkt-pricing__note">Four 30-minute lessons, or five depending on the month.</p>
          <button type="button" className="mkt-btn mkt-btn--gold" onClick={() => scrollToSection('contact-section')}>
            Ask about openings
          </button>
        </div>
      </div>
    </section>
  )
}

export default PricingSection

