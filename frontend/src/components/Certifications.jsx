import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import Spot from './Spot';
import { certs } from '../data';

function Viewer({ cert, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const o = document.body.style.overflow; document.body.style.overflow = 'hidden';
    ref.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = o; prev?.focus?.(); };
  }, [onClose]);
  return (
    <div className="cert-back" onClick={onClose} role="dialog" aria-modal="true" aria-label={cert.title}>
      <div className="cert-sheet" onClick={(e) => e.stopPropagation()}>
        <button ref={ref} className="cert-x" onClick={onClose} aria-label="Close">✕</button>
        <div className={`cert-stage ${cert.round ? 'is-round' : ''}`}>
          <img src={cert.image} alt={cert.alt} className="cert-img" />
        </div>
        <div className="cert-actions">
          <div className="min-w-0 flex-1">
            <p className="cert-ttl">{cert.title}</p>
            <p className="cert-note">{cert.issuer} · {cert.date}</p>
          </div>
          <a href={cert.href} target="_blank" rel="noreferrer" className="cert-verify">Verify on {cert.where} ↗</a>
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  const [open, setOpen] = useState(null);
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-6 py-24 border-t border-line">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-muted">03 · Certifications</p>
        <h2 className="mt-3 font-display text-5xl md:text-6xl">Proof, not just claims.</h2>
        <p className="mt-4 max-w-xl text-muted">Tap a badge to preview it. Every one links to the issuer&apos;s own verification page.</p>
      </Reveal>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c) => (
          <Reveal key={c.id}>
            <Spot className="h-full rounded-2xl border border-line bg-panel">
              <button onClick={() => setOpen(c)} className="cert-card block h-full w-full p-3 text-left" aria-label={`Preview ${c.title}`}>
                <span className={`cert-thumb ${c.round ? 'is-round' : ''}`}>
                  <img src={c.image} alt="" loading="lazy" />
                </span>
                <span className="block px-2 pb-2 pt-4">
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-muted">{c.issuer} · {c.date}</span>
                  <span className="mt-1 block font-display text-xl leading-snug">{c.title}</span>
                  <span className="mt-2 inline-block text-xs text-accent-ink">Preview ↗</span>
                </span>
              </button>
            </Spot>
          </Reveal>
        ))}
      </div>
      {open && <Viewer cert={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
