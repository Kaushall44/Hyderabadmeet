const message = encodeURIComponent('Hello, I would like to enquire with Hyderabad Meet. Please share current profile and availability details.');

export function ContactStrip() {
  return <div className="contact-strip">
    <div><span className="eyebrow">A PERSONAL ENQUIRY</span><h2>Let the details<br/>fall into place.</h2><p>Reach out to ask about a profile, location, or current availability.</p></div>
    <div className="contact-actions"><a className="button button-light" href={`https://wa.me/916969696969?text=${message}`} target="_blank" rel="noopener noreferrer">WhatsApp the team <span>↗</span></a><a className="button button-outline" href="tel:+916969696969">Call +91 69696 96969</a></div>
    <span className="contact-orb" aria-hidden="true">HM</span>
  </div>;
}
