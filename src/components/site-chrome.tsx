import Link from 'next/link';

const nav = [['Profiles','/profiles'],['Locations','/locations'],['Services','/services'],['About','/about'],['Pricing','/pricing'],['Contact','/contact']];

export function Header() {
  return <header className="site-header"><div className="nav-wrap">
    <Link className="brand" href="/" aria-label="Hyderabad Meet home"><span className="brand-mark">HM</span><span>HYDERABAD <i>MEET</i><small>THE CITY, A LITTLE CLOSER</small></span></Link>
    <nav className="main-nav" aria-label="Main navigation">{nav.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>
    <a className="nav-contact" href="https://wa.me/918595767689?text=Hello%2C%20I%27d%20like%20to%20enquire%20with%20Hyderabad%20Meet." target="_blank" rel="noopener noreferrer">Enquire <span>↗</span></a>
    <details className="mobile-menu"><summary aria-label="Open navigation">☰</summary><div>{nav.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</div></details>
  </div></header>;
}

export function Footer() {
  return <footer className="footer"><div className="footer-main">
    <div className="footer-brand"><Link className="brand" href="/"><span className="brand-mark">HM</span><span>HYDERABAD <i>MEET</i><small>THE CITY, A LITTLE CLOSER</small></span></Link><p>A thoughtful directory of profile introductions, city notes and Hyderabad neighborhood guides.</p><a href="mailto:info.aarohiverma@gmail.com">info.aarohiverma@gmail.com</a></div>
    <div><h3>Explore</h3><Link href="/profiles">Profiles</Link><Link href="/locations">Locations</Link><Link href="/services">Services</Link><Link href="/about">About Hyderabad Meet</Link><Link href="/pricing">Pricing</Link><Link href="/contact">Contact</Link></div>
    <div><h3>Popular areas</h3><Link href="/locations/banjara-hills">Banjara Hills</Link><Link href="/locations/jubilee-hills">Jubilee Hills</Link><Link href="/locations/hitech-city">Hitech City</Link><Link href="/locations/gachibowli">Gachibowli</Link><Link href="/locations/madhapur">Madhapur</Link></div>
    <div><h3>Get in touch</h3><a href="tel:+918595767689">+91 85957 67689</a><a href="https://wa.me/918595767689?text=Hello%2C%20I%27d%20like%20to%20enquire%20with%20Hyderabad%20Meet." target="_blank" rel="noopener noreferrer">WhatsApp enquiry ↗</a><p className="footer-note">Please confirm details and availability directly.</p></div>
  </div><div className="footer-bottom"><span>© 2026 Hyderabad Meet</span><span>Adults 18+ · Profile details are subject to confirmation</span><div><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><Link href="/disclaimer">Disclaimer</Link></div></div></footer>;
}

export function SectionHeading({eyebrow,title,copy,align='left'}:{eyebrow:string;title:string;copy?:string;align?:'left'|'center'}) {
  return <div className={`section-heading ${align==='center'?'center':''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy&&<p>{copy}</p>}</div>;
}
