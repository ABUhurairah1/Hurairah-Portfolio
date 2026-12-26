import { aboutIntro, experience } from '@/data/experience';
import { site } from '@/data/site';
import { useClock } from '@/hooks/useClock';
import { TechStack } from './TechStack';
import '../EditorialSections.css';

export function AboutMe() {
  const time = useClock();

  return (
    <section className="ed-section" id="aboutScroll" aria-labelledby="about-heading">
      <div className="container">
        <p className="ed-kicker">About Abu Hurairah</p>
        <h2 className="ab-statement" id="about-heading">
          I turn complex ideas into{' '}
          <span>clean, dependable products</span> that real businesses run on every day.
        </h2>

        <div className="ab-grid">
          <div className="ab-meta-list">
            <div className="ab-meta-item">
              <span className="ab-meta-key">Current Role</span>
              <span className="ab-meta-val">Full-Stack &amp; AI Developer · FalconXoft</span>
            </div>
            <div className="ab-meta-item">
              <span className="ab-meta-key">Leadership</span>
              <span className="ab-meta-val">Technical Direction &amp; Mentoring</span>
            </div>
            <div className="ab-meta-item">
              <span className="ab-meta-key">Based In</span>
              <span className="ab-meta-val">Sheikhupura, Pakistan · Remote Worldwide</span>
            </div>
            <div className="ab-meta-item">
              <span className="ab-meta-key">Local Time</span>
              <span className="ab-meta-val" style={{ fontFamily: 'var(--font-mono)' }}>
                {site.timezoneLabel} {time}
              </span>
            </div>
            <div className="ab-meta-item">
              <span className="ab-meta-key">Education</span>
              <span className="ab-meta-val">BS Software Engineering · VU</span>
            </div>
          </div>

          <div className="ab-prose">
            <p>{aboutIntro}</p>
            <p>
              My focus is simple: strong fundamentals underneath, applied AI where it genuinely
              saves time or grows revenue, and clear communication from kickoff to launch — even if
              you aren&apos;t technical.
            </p>
            <div className="ab-meta-list" style={{ marginTop: 22 }}>
              {experience.map((item) => (
                <div className="ab-meta-item" key={item.role} style={{ paddingBottom: 12 }}>
                  <span className="ab-meta-val" style={{ textAlign: 'left', fontSize: 14.5 }}>
                    {item.role}
                  </span>
                  <span className="ab-meta-key" style={{ whiteSpace: 'nowrap' }}>
                    {item.years}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <TechStack />
      </div>
    </section>
  );
}
