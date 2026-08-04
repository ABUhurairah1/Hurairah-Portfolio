import { faqs } from '@/data/faq';
import { Accordion } from '@/components/ui/Accordion';
import './Faq.css';

export function Faq() {
  return (
    <section className="section-faq flat-spacing" aria-labelledby="faq-heading">
      <div className="container">
        <div className="s-header d-block">
          <h2
            className="text-display-2 letter-space--3 text-center effectFade fadeUp"
            id="faq-heading"
          >
            Frequently <br />
            asked questions
          </h2>
        </div>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <Accordion
              items={faqs.map((faq) => ({
                id: faq.id,
                question: faq.question,
                answer: faq.answer,
              }))}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
