import { scrollToSection, STUDIO_PHONE_DISPLAY, STUDIO_PHONE_TEL } from '../lib/marketing'

const Hero = () => {
  return (
    <section id="hero" className="mkt-hero">
      <div className="mkt-hero__stage">
        <div className="mkt-hero__content">
          <p className="mkt-kicker" data-reveal>Private drum lessons in Claremore & Tulsa</p>
          <h1 data-reveal>Learn drums with a working musician.</h1>
          <p className="mkt-hero__lede" data-reveal>
            Mark Proctor teaches personalized lessons for beginners, returning players, and students
            who want tighter timing, stronger grooves, and music they actually want to play.
          </p>
          <div className="mkt-hero__actions" data-reveal>
            <button type="button" className="mkt-btn mkt-btn--gold" onClick={() => scrollToSection('contact-section')}>
              Book a first lesson
            </button>
            <button type="button" className="mkt-btn mkt-btn--ghost" onClick={() => scrollToSection('pricing-section')}>
              See pricing
            </button>
          </div>
          <div className="mkt-hero__meta" data-reveal>
            <a href={STUDIO_PHONE_TEL}>{STUDIO_PHONE_DISPLAY}</a>
            <span>All ages and skill levels</span>
          </div>
        </div>
        <figure className="mkt-hero__photo" data-reveal data-reveal-delay="160">
          <img src="/backgroundImage.png" alt="Mark Proctor playing drums on stage" />
        </figure>
      </div>
      <div className="mkt-hero__proof">
        <div data-reveal>
          <strong>Local</strong>
          <span>Claremore and Tulsa, Oklahoma</span>
        </div>
        <div data-reveal>
          <strong>Personal</strong>
          <span>Lessons built around your goals</span>
        </div>
        <div data-reveal>
          <strong>$100</strong>
          <span>Per month for private lessons</span>
        </div>
        <div className="mkt-hero__sabian" data-reveal>
          <img src="/sabianEducationNetwork.png" alt="Sabian Education Network" />
        </div>
      </div>
    </section>
  )
}

export default Hero
