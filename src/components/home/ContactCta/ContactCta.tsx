import { useState } from 'react';
import { site } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { ContactForm } from './ContactForm';
import '../EditorialSections.css';

export function ContactCta() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard?.writeText(site.email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  const whatsappUrl = `https://wa.me/${site.phone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(
    "Hi Abu Hurairah, I'd love to discuss a project."
  )}`;

  return (
    <section className="ed-section ct-poster" id="contactScroll" aria-labelledby="contact-heading">
      <div className="ct-aurora" aria-hidden="true" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <p className="ed-kicker">Let&apos;s Talk</p>
        <h2 className="ct-title" id="contact-heading">
          Let&apos;s build something <em>unforgettable.</em>
        </h2>
        <p className="ed-sub" style={{ margin: '0 auto 30px', textAlign: 'center' }}>
          Tell me what you need in plain English — fixed-scope projects and monthly support
          available, with a reply within 24 hours.
        </p>

        <div className="ct-actions">
          <Button href={whatsappUrl} variant="primary" magnetic>
            Chat on WhatsApp ↗
          </Button>
          <Button onClick={handleCopy} variant="secondary">
            {copied ? 'Email copied ✓' : `Copy ${site.email}`}
          </Button>
        </div>

        <div className="ct-form-panel">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
