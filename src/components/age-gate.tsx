'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

export function AgeGate() {
  const [open, setOpen] = useState(true);
  const [declined, setDeclined] = useState(false);
  const confirmButton = useRef<HTMLButtonElement>(null);
  const leaveLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  useEffect(() => {
    if (open && !declined) confirmButton.current?.focus();
    if (open && declined) leaveLink.current?.focus();
  }, [open, declined]);

  function keepFocusInside(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Tab') return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]');
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function confirmAge() {
    setOpen(false);
  }

  if (!open) return null;

  return <div className="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-title" onKeyDown={keepFocusInside}>
    <div className="age-gate-card">
      <span className="age-gate-mark" aria-hidden="true">A</span>
      {!declined ? <>
        <span className="eyebrow">HYDERABAD MEET · HYDERABAD</span>
        <h2 id="age-title">Are you 18<br/><em>or older?</em></h2>
        <p>This website is intended for adults. Confirm that you are 18 years of age or older to continue.</p>
        <div className="age-gate-actions">
          <button ref={confirmButton} className="button button-gold" onClick={confirmAge}>Yes, I am 18 or older <span>↗</span></button>
          <button className="age-decline" onClick={() => setDeclined(true)}>No, I am under 18</button>
        </div>
        <small>By continuing, you confirm that you meet the age requirement.</small>
      </> : <>
        <span className="eyebrow">ACCESS RESTRICTED</span>
        <h2 id="age-title">This site is for<br/><em>adults 18+.</em></h2>
        <p>You cannot continue to this website. Please leave this page.</p>
        <a ref={leaveLink} className="button button-gold" href="https://www.google.com/">Leave site <span>↗</span></a>
      </>}
    </div>
  </div>;
}
