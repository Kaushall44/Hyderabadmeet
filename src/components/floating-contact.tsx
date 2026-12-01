const message = encodeURIComponent('Hello, I would like to enquire with Hyderabad Meet. Please share current profile and availability details.');

export function FloatingContact() {
  return <aside className="floating-contact" aria-label="Quick contact">
    <a className="floating-action floating-phone" href="tel:+918595767689" aria-label="Call Hyderabad Meet at +91 85957 67689">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.24.19 2.45.56 3.57a1 1 0 0 1-.25 1.02l-2.19 2.2Z"/></svg>
    </a>
    <a className="floating-action floating-whatsapp" href={`https://wa.me/918595767689?text=${message}`} target="_blank" rel="noopener noreferrer" aria-label="Message Hyderabad Meet on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.02 3C8.86 3 3.04 8.8 3.04 15.94c0 2.28.6 4.5 1.74 6.46L3 29l6.78-1.77a13.06 13.06 0 0 0 6.23 1.58h.01c7.16 0 12.98-5.8 12.98-12.94 0-3.46-1.35-6.71-3.8-9.16A12.9 12.9 0 0 0 16.02 3Zm0 23.6h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-4.02 1.05 1.07-3.9-.26-.4a10.7 10.7 0 0 1-1.65-5.67c0-5.93 4.83-10.75 10.78-10.75 2.88 0 5.58 1.12 7.62 3.15a10.67 10.67 0 0 1 3.15 7.6c0 5.93-4.84 10.76-10.78 10.76Zm5.91-8.06c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.52-.16-.73.16-.21.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.33-.16-1.37-.5-2.6-1.58-.96-.85-1.61-1.9-1.8-2.22-.2-.32-.02-.5.14-.66.15-.14.33-.38.49-.56.16-.19.22-.32.33-.53.1-.21.05-.4-.03-.56-.08-.16-.73-1.74-1-2.38-.27-.63-.55-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.31-1.13 1.1-1.13 2.67s1.16 3.1 1.32 3.32c.16.21 2.28 3.47 5.52 4.87.77.33 1.37.53 1.84.68.77.24 1.47.2 2.02.12.62-.1 1.9-.77 2.17-1.52.27-.74.27-1.37.19-1.5-.08-.13-.3-.2-.62-.37Z"/></svg>
    </a>
  </aside>;
}
