import { faqs } from '@/data/faq';
import { site } from '@/data/site';
import '../EditorialSections.css';

export function FaqSimple() {
  const whatsappUrl = `https://wa.me/${site.phone.replace(/[^\d]/g, '')}`;

  return (
    <section className="ed-section ed-section--tinted" id="faqScroll" aria-labelledby="faq-heading">
      <div className="container">
        <div className="fq-layout">
          <div className="fq-side">
            <p className="ed-kicker">Quick Answers</p>
            <h2 className="ed-display" id="faq-heading" style={{ fontSize: 'clamp(30px, 3.8vw, 52px)' }}>
              Before we start
            </h2>
            <p className="ed-sub">
              Honest answers to the things founders and clients usually ask first.
            </p>
            <div style={{ marginTop: 28 }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wk-archive-link"
              >
                Still have a question? Message on WhatsApp ↗
              </a>
            </div>
          </div>

          <div className="fq-list">
            {faqs.map((faq, idx) => (
              <details className="fq-item" key={faq.id} open={idx === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
