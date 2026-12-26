import { Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { site } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { ServicesSimple } from '@/components/home/Services/ServicesSimple';
import { ProcessSimple } from '@/components/home/Process/ProcessSimple';
import { FaqSimple } from '@/components/home/Faq/FaqSimple';
import '@/components/projects/ProjectPages.css';

export default function ServicesPage() {
  const jsonLd = [
    {
      '@type': 'WebPage',
      name: `Services — ${site.name}`,
      url: `${site.url}/services`,
      description:
        'AI assistants, voice & call agents, custom web & mobile apps, and payment/API integrations built end to end.',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services` },
      ],
    },
  ];

  return (
    <div>
      <Seo
        title={`Services — ${site.name}`}
        description="AI assistants, voice & call agents, custom websites & mobile apps, and Stripe/WhatsApp/AWS integrations built end to end."
        path="/services"
        jsonLd={jsonLd}
      />

      <section className="pj-hero">
        <div className="pj-hero-grid" aria-hidden="true" />
        <div className="container pj-hero-inner">
          <nav className="pj-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="pj-crumbs-sep" aria-hidden="true">/</span>
            <span className="pj-crumbs-current" aria-current="page">
              Services
            </span>
          </nav>

          <div className="pj-hero-row">
            <div>
              <h1 className="pj-title">Services</h1>
              <p className="pj-lead">
                Practical software and 24/7 AI systems built around your business goals — explained
                in plain English, delivered end to end.
              </p>
            </div>
            <Button href="/contact" variant="primary" magnetic>
              Start a Project →
            </Button>
          </div>
        </div>
      </section>

      <ServicesSimple />
      <ProcessSimple />
      <FaqSimple />
    </div>
  );
}
