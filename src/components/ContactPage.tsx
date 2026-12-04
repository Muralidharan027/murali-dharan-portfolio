import { useEffect, useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import illustration from '../assets/contact-illustration.webp'
import darkArtwork from '../assets/contact-dark-artwork.webp'
import { portfolio } from '../content'
import { pageLink, paths } from '../routes'
import '../styles/contact.css'

const connectEmail = 'muralidharan.connect@gmail.com'
const contactFormAction = 'https://formsubmit.co/30c526dbc1323980837c1a6492ada65f'

export function ContactPage({ dark }: { dark: boolean }) {
  const [desktop, setDesktop] = useState(() => window.matchMedia('(min-width: 761px)').matches)
  const showDarkArtwork = dark && desktop

  useEffect(() => {
    const viewport = window.matchMedia('(min-width: 761px)')
    const update = () => setDesktop(viewport.matches)
    viewport.addEventListener('change', update)
    update()
    return () => viewport.removeEventListener('change', update)
  }, [])

  const returnUrl = new URL(window.location.href)
  const messageAccepted = returnUrl.searchParams.get('sent') === '1'
  returnUrl.pathname = pageLink(paths.contact, 'en')
  returnUrl.searchParams.set('sent', '1')
  returnUrl.hash = 'contact-confirmation'

  return (
    <main id="main" className="contact-screen" lang="en" aria-labelledby="contact-title">
      <div className="contact-composition">
        {showDarkArtwork
          ? <img className="contact-dark-portrait" src={darkArtwork} width="1243" height="689" fetchPriority="high" alt="" />
          : <img className="contact-illustration" src={illustration} width="1024" height="1024" fetchPriority="high" alt="" />}
        <header className="contact-intro">
          <p>Get in touch</p>
          <h1 id="contact-title"><span>Let's</span>{' '}<span>connect.</span></h1>
          <svg className="contact-underline" aria-hidden="true" viewBox="0 0 275 28" fill="none">
            <path d="M6 16C89 3 178 1 268 7M53 23c58-10 116-13 170-12" />
          </svg>
        </header>
        <div className="contact-invitation">
          <p><span>A project idea?</span>{' '}<span>A question?</span>{' '}<span>Or just a hello?</span></p>
          <p><mark>I’d love to hear from you.</mark></p>
        </div>

        <address className="contact-details">
          <a href={'mailto:' + connectEmail}><Mail aria-hidden="true" /><span>{connectEmail}</span></a>
          <a href={'tel:' + portfolio.phone.replaceAll(' ', '')}><Phone aria-hidden="true" /><span>{portfolio.phone}</span></a>
          <span><MapPin aria-hidden="true" /><span>{portfolio.city}</span></span>
        </address>

        <svg className="contact-form-arrow" aria-hidden="true" viewBox="0 0 90 74" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3c-3 31 25 53 78 57m-16-15 19 15-17 12" />
        </svg>
        {messageAccepted ? (
          <section className="contact-form" id="contact-confirmation" aria-labelledby="contact-thanks-title" tabIndex={-1}>
            <div className="contact-confirmation contact-form-wide">
              <h2 id="contact-thanks-title">thank you...Have a Nice Day</h2>
              <a href={pageLink(paths.contact, 'en')}>Send another message</a>
            </div>
          </section>
        ) : (
          <form className="contact-form" action={contactFormAction} method="post" aria-describedby="contact-send-note">
            <input type="hidden" name="_next" value={returnUrl.href} />
            <label>
              <span className="sr-only">Your Name</span>
              <input name="name" autoComplete="name" placeholder="Your Name" required maxLength={100} />
            </label>
            <label>
              <span className="sr-only">Your Email</span>
              <input type="email" name="email" autoComplete="email" placeholder="Your Email" required maxLength={254} />
            </label>
            <label className="contact-form-wide">
              <span className="sr-only">Subject</span>
              <input name="_subject" placeholder="Subject" required maxLength={160} />
            </label>
            <label className="contact-form-wide">
              <span className="sr-only">Your Message</span>
              <textarea name="message" placeholder="Your Message" rows={4} required maxLength={1500} />
            </label>
            <button className="contact-send contact-form-wide" type="submit">
              Send Message <Send aria-hidden="true" strokeWidth={1.55} />
            </button>
            <p id="contact-send-note" className="sr-only">FormSubmit handles delivery by email and may ask you to complete a spam check.</p>
          </form>
        )}
      </div>
    </main>
  )
}
