import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import '../EditorialSections.css';

interface Cap {
  id: 'ai' | 'apps' | 'payments';
  num: string;
  name: string;
  summary: string;
  tags: string[];
  label: string;
}

const CAPS: Cap[] = [
  {
    id: 'ai',
    num: '01',
    name: 'AI Assistants & Voice',
    summary:
      'Give customers instant, human-sounding answers over phone calls, WhatsApp, and website chat — 24/7, with leads logged automatically.',
    tags: ['Voice Agents', 'WhatsApp AI', 'Chatbots', 'RAG', 'Python'],
    label: 'LIVE CONVERSATION PREVIEW',
  },
  {
    id: 'apps',
    num: '02',
    name: 'Websites & Mobile Apps',
    summary:
      'Custom web platforms, internal dashboards, and iOS/Android apps designed to feel effortless and scale cleanly as your business grows.',
    tags: ['React', 'Next.js', 'React Native', 'Django', 'Node.js', 'PostgreSQL'],
    label: 'PRODUCT DASHBOARD PREVIEW',
  },
  {
    id: 'payments',
    num: '03',
    name: 'Payments & Automation',
    summary:
      'Wire Stripe, crypto checkout, email, SMS, and team alerts into one smooth flow so nobody wastes hours copying data manually.',
    tags: ['Stripe', 'Twilio', 'Redis', 'WebSockets', 'AWS', 'Docker'],
    label: 'REAL-TIME EVENT STREAM',
  },
];

export function ServicesSimple() {
  const [active, setActive] = useState<Cap['id']>('ai');
  const demoRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  const current = CAPS.find((c) => c.id === active) ?? CAPS[0];

  useGSAP(
    () => {
      if (reduceMotion || !demoRef.current) return;
      gsap.fromTo(
        demoRef.current.querySelectorAll('.sv-anim'),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, ease: 'power3.out' }
      );
    },
    { dependencies: [active, reduceMotion] }
  );

  return (
    <section className="ed-section" id="serviceScroll" aria-labelledby="services-heading">
      <div className="container">
        <p className="ed-kicker">What I Build</p>
        <h2 className="ed-display" id="services-heading">
          See how each system works
        </h2>
        <p className="ed-sub">
          No confusing tech buzzwords — pick a capability below to preview the exact kind of real
          workflow I build for businesses.
        </p>

        <div className="sv-grid">
          <div className="sv-rows" role="tablist" aria-label="Services">
            {CAPS.map((cap) => {
              const isOpen = cap.id === active;
              return (
                <div className={`sv-row ${isOpen ? 'is-active' : ''}`} key={cap.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isOpen}
                    className="sv-trigger"
                    onClick={() => setActive(cap.id)}
                  >
                    <span className="sv-trigger-left">
                      <span className="sv-num">{cap.num}</span>
                      <span className="sv-name">{cap.name}</span>
                    </span>
                    <span className="sv-indicator" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="sv-panel">
                      <p>{cap.summary}</p>
                      <div className="sv-tags">
                        {cap.tags.map((t) => (
                          <span className="sv-tag" key={t}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="sv-demo-shell" ref={demoRef} aria-live="polite">
            <div className="sv-demo-bar">
              <div className="sv-demo-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="sv-demo-label">{current.label}</span>
            </div>

            {active === 'ai' && (
              <div className="sv-chat">
                <div className="sv-bubble sv-bubble--user sv-anim">
                  Hi! Do you have openings for a car wrap this Friday?
                  <span className="sv-bubble-meta">WhatsApp · 11:02 AM</span>
                </div>
                <div className="sv-bubble sv-bubble--ai sv-anim">
                  Yes! Friday 2:00 PM &amp; 4:30 PM are open. Upload a photo of your car and I can
                  reserve a slot and show you a preview first.
                  <span className="sv-bubble-meta">AI Assistant · replied in 0.8s</span>
                </div>
                <div className="sv-bubble sv-bubble--user sv-anim">
                  2:00 PM works great, book it please!
                  <span className="sv-bubble-meta">WhatsApp · 11:03 AM</span>
                </div>
                <div className="sv-bubble sv-bubble--ai sv-anim">
                  Booked for Friday 2:00 PM ✓ Confirmation sent to your phone and added to the
                  team calendar.
                  <span className="sv-bubble-meta">Synced automatically · CRM updated</span>
                </div>
              </div>
            )}

            {active === 'apps' && (
              <div className="sv-app-frame">
                <div className="sv-kpi sv-anim">
                  <span className="sv-kpi-label">Active Users</span>
                  <span className="sv-kpi-val">12,480</span>
                  <span className="sv-kpi-trend">↑ 24% this month</span>
                </div>
                <div className="sv-kpi sv-anim">
                  <span className="sv-kpi-label">Avg Response</span>
                  <span className="sv-kpi-val">140ms</span>
                  <span className="sv-kpi-trend">Fast globally</span>
                </div>
                <div className="sv-chart-strip sv-anim" aria-hidden="true">
                  {[38, 56, 44, 72, 61, 88, 76, 94].map((h, i) => (
                    <span className="sv-chart-bar" key={i} style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            )}

            {active === 'payments' && (
              <div className="sv-ledger">
                {[
                  { name: 'Stripe payment received', tag: 'VERIFIED' },
                  { name: 'Database order marked paid', tag: '200 OK' },
                  { name: 'WhatsApp receipt sent to buyer', tag: 'DELIVERED' },
                  { name: 'Team notified on Slack', tag: 'SYNCED' },
                ].map((ev) => (
                  <div className="sv-event sv-anim" key={ev.name}>
                    <span className="sv-event-left">
                      <span className="sv-event-dot" aria-hidden="true" />
                      {ev.name}
                    </span>
                    <span className="sv-event-badge">{ev.tag}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
