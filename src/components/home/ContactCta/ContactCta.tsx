import { Link } from 'react-router-dom';
import { Media } from '@/components/ui/Media';
import { ContactForm } from './ContactForm';
import './ContactCta.css';

export function ContactCta() {
  return (
    <section
      className="section-cta flat-spacing"
      id="contactScroll"
      aria-labelledby="contact-heading"
    >
      <div className="bg-img">
        <Media src="item/bg-3.png" alt="" width={1440} height={1081} />
      </div>

      <div className="s-header d-block">
        <div className="container">
          <div className="row">
            <div className="col-2 offset-lg-2 col-lg-2">
              <div className="col-left">
                <Link to="/" className="logo-custom" aria-label="Home">
                  {/* Was the template's "D" mark; the monogram matches the header. */}
                  <span className="logo-site-sv logo-monogram" aria-hidden="true">
                    AH
                  </span>
                  <span className="line-vertical left" />
                  <span className="line-vertical right" />
                  <span className="line-horizontal top" />
                  <span className="line-horizontal bottom" />
                </Link>
              </div>
            </div>

            <div className="col-10 col-lg-6">
              <h2
                className="text-display-2 letter-space--3 text-end effectFade fadeUp"
                id="contact-heading"
              >
                Let’s build <br />
                something that ships
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
