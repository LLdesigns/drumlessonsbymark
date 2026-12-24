import { scrollToSection, STUDIO_PHONE_DISPLAY, STUDIO_PHONE_TEL } from '../lib/marketing'

const Hero = () => {
  return (
    <section id="hero" className="mkt-hero">
      <div className="mkt-hero__media" aria-hidden="true">
        <img src="/backgroundImage.png" alt="" />
      </div>
      <div className="mkt-hero__shade" />
      <div className="mkt-hero__content">
        <p className="mkt-kicker">Private drum lessons in Claremore & Tulsa</p>
        <h1>Learn drums with a working musician.</h1>
        <p className="mkt-hero__lede">
          Mark Proctor teaches personalized lessons for beginners, returning players, and students
          who want tighter timing, stronger grooves, and music they actually want to play.
        </p>
        <div className="mkt-hero__actions">
          <button type="button" className="mkt-btn mkt-btn--gold" onClick={() => scrollToSection('contact-section')}>
            Book a first lesson
          </button>
          <button type="button" className="mkt-btn mkt-btn--ghost" onClick={() => scrollToSection('pricing-section')}>
            See pricing
          </button>
        </div>
        <div className="mkt-hero__meta">
          <a href={STUDIO_PHONE_TEL}>{STUDIO_PHONE_DISPLAY}</a>
          <span>All ages and skill levels</span>
        </div>
      </div>
      <div className="mkt-hero__proof">
        <div>
          <strong>Local</strong>
          <span>Claremore and Tulsa, Oklahoma</span>
        </div>
        <div>
          <strong>Personal</strong>
          <span>Lessons built around your goals</span>
        </div>
        <div>
          <strong>$100</strong>
          <span>Per month for private lessons</span>
        </div>
        <div className="mkt-hero__sabian">
          <img src="/sabianEducationNetwork.png" alt="Sabian Education Network" />
        </div>
      </div>
    </section>
  )
}

export default Hero
