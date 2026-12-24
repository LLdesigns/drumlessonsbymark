import { Link } from 'react-router-dom'
import {
  STUDIO_EMAIL,
  STUDIO_EMAIL_HREF,
  STUDIO_PHONE_DISPLAY,
  STUDIO_PHONE_TEL,
} from '../lib/marketing'

const Footer = () => {
  return (
    <footer className="mkt-footer">
      <div className="mkt-wrap mkt-footer__inner" data-reveal>
        <div>
          <img src="/logoMP.svg" alt="" className="mkt-footer__logo" />
          <p>Private drum lessons with Mark Proctor in Claremore and Tulsa, Oklahoma.</p>
        </div>
        <div className="mkt-footer__contact">
          <a href={STUDIO_PHONE_TEL}>{STUDIO_PHONE_DISPLAY}</a>
          <a href={STUDIO_EMAIL_HREF}>{STUDIO_EMAIL}</a>
          <span>Claremore, OK · Tulsa, OK</span>
        </div>
        <Link to="/login" className="mkt-footer__login">
          Student login
        </Link>
      </div>
    </footer>
  )
}

export default Footer
