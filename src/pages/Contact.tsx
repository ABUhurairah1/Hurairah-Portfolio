import { Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { site } from '@/data/site';
import { ContactCta } from '@/components/home/ContactCta/ContactCta';
import { FaqSimple } from '@/components/home/Faq/FaqSimple';
import '@/components/projects/ProjectPages.css';

export default function ContactPage() {
  const jsonLd = [
    {
      '@type': 'ContactPage',
      name: `Contact — ${site.name}`,
      url: `${site.url}/contact`,
      description: `Get in touch with ${site.name} for web apps, mobile apps, and AI systems.`,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: `${site.url}/contact` },
      ],
    },
  ];

  return (
    <div>
      <Seo
        title={`Contact — ${site.name}`}
        description={`Start a project with ${site.name}. Fixed-scope builds and monthly support for websites, mobile apps, and AI assistants.`}
        path="/contact"
        jsonLd={jsonLd}
      />

      <section className="pj-hero">
        <div className="pj-hero-grid" aria-hidden="true" />
        <div className="container pj-hero-inner">
          <nav className="pj-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="pj-crumbs-sep" aria-hidden="true">/</span>
            <span className="pj-crumbs-current" aria-current="page">
              Contact
            </span>
          </nav>

          <div className="pj-hero-row">
            <div>
              <h1 className="pj-title">Contact</h1>
              <p className="pj-lead">
                Tell me what you want to build in plain English — no technical spec needed. I reply
                within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
      <FaqSimple />
    </div>
  );
}
