import { techStack } from '@/data/techStack';
import { Marquee } from '@/components/ui/Marquee';
import { Media } from '@/components/ui/Media';
import './TechStack.css';

/**
 * Hovering a row swaps the static label for a scrolling band of the tool name
 * and its logo — `infiniteslide.js` in the original, a CSS marquee here.
 *
 * The template drove `.active` from a jQuery `mouseenter` handler
 * (`clickActive()`); since the rows are not interactive, `:hover` in CSS does
 * the same job with no JavaScript and no bogus tabindex. The first row keeps
 * the `.active` class so the section does not start visually empty.
 */
export function TechStack() {
  return (
    <section className="section-tech-stack flat-spacing" aria-labelledby="tech-heading">
      <div className="container">
        <h2 className="mini-title text-caption text-white-64 text-center" id="tech-heading">
          TECH STACK
        </h2>
      </div>

      <ul className="tech-stack-list main-action-active">
        {techStack.map((tech, index) => (
          <li className={`wg-tech btn-active${index === 0 ? ' active' : ''}`} key={tech.name}>
            <div className="tech_text letter-space--2">
              <p className="h1 fw-normal">{tech.name}</p>
              <p className="h6 fw-normal">{tech.proficiency}%</p>
            </div>

            <div className="infiniteSlide_tech_main" aria-hidden="true">
              <Marquee className="infiniteSlide_tech" duration={18} repeat={4}>
                <div className="app_name">
                  <div className="tech_text letter-space--2">
                    <p className="h1 text">{tech.name}</p>
                    <p className="h6 process fw-normal">{tech.proficiency}%</p>
                  </div>
                </div>
                <div className="app_icon">
                  <Media src={tech.logo} alt="" width={136} height={68} />
                </div>
              </Marquee>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
