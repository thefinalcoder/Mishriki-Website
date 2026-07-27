import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Building2,
  Check,
  ChevronRight,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Network,
  Sparkles,
  Users,
} from "lucide-react";
import { TopologyGraphic } from "@/components/TopologyGraphic";
import {
  caseStudies,
  experiences,
  externalLinks,
  labs,
  leadership,
  metrics,
  skillGroups,
} from "@/content/portfolio";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <a className="wordmark" href="#top" aria-label="Eli Mishriki, home">
            <span className="wordmark__mark">EM</span>
            <span className="wordmark__name">Eli Mishriki</span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a
            aria-label="Email Eli Mishriki"
            className="header-contact"
            href="mailto:eli.mishriki@gmail.com"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.slice(0, 4).map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero__mesh" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__copy">
              <div className="eyebrow" data-reveal>
                <span className="status-dot" aria-hidden="true" />
                Systems Engineer · San Diego, California
              </div>
              <h1 data-reveal>
                Infrastructure.
                <br />
                Automation.
                <br />
                <span>Applied AI.</span>
              </h1>
              <p className="hero__intro" data-reveal>
                I work across infrastructure, automation, and applied AI. I
                enjoy taking ownership, helping teams succeed, and making
                complex systems easier to build and operate.
              </p>
              <div className="hero__actions" data-reveal>
                <a className="button button--primary" href="#work">
                  View my work
                  <ArrowDown size={17} strokeWidth={2} aria-hidden="true" />
                </a>
                <a
                  className="button button--secondary"
                  href="/eli-mishriki-resume.pdf"
                >
                  Download résumé
                  <Download size={17} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a
                  className="button button--text"
                  href="https://www.linkedin.com/in/elimishriki"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="hero__visual" data-reveal>
              <div className="portrait-card">
                <div className="portrait-card__image">
                  <Image
                    src="/eli-mishriki.jpg"
                    alt="Eli Mishriki"
                    fill
                    priority
                    sizes="(max-width: 900px) 92vw, 440px"
                  />
                </div>
                <div className="portrait-card__meta">
                  <span>Currently</span>
                  <strong>System Engineer at LPL Financial</strong>
                </div>
              </div>
              <div className="hero__topology">
                <TopologyGraphic />
              </div>
            </div>
          </div>
          <div className="container hero__footer">
            <p>
              Building the systems behind financial platforms and
              critical-energy infrastructure.
            </p>
            <a href="#impact" aria-label="Continue to impact metrics">
              <span>Scroll to explore</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="impact" id="impact" aria-label="Impact metrics">
          <div className="container impact__grid">
            {metrics.map((metric, index) => (
              <div className="metric" key={metric.label} data-reveal>
                <span className="metric__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section section--paper work" id="work">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="section-kicker">Selected work</span>
                <h2>Complex work, made clearer.</h2>
              </div>
              <p>
                Public-level case studies from infrastructure, automation, and
                critical-energy projects. The details stay intentionally
                focused on my contribution and measurable outcomes.
              </p>
            </div>

            <div className="case-studies">
              {caseStudies.map((study) => (
                <article className="case-study" key={study.number} data-reveal>
                  <div className="case-study__rail">
                    <span>{study.number}</span>
                    <i />
                    <span>{study.period}</span>
                  </div>
                  <div className="case-study__content">
                    <div className="case-study__title">
                      <p>{study.organization}</p>
                      <h3>{study.title}</h3>
                    </div>
                    <p className="case-study__summary">{study.summary}</p>
                    <p className="case-study__contribution">
                      {study.contribution}
                    </p>
                    <div className="case-study__outcomes">
                      {study.outcomes.map((outcome) => (
                        <div key={outcome}>
                          <Check size={16} strokeWidth={2} aria-hidden="true" />
                          <span>{outcome}</span>
                        </div>
                      ))}
                    </div>
                    <div className="tag-row">
                      {study.disciplines.map((discipline) => (
                        <span key={discipline}>{discipline}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="container experience__grid">
            <div className="experience__intro" data-reveal>
              <span className="section-kicker section-kicker--dark">
                Experience
              </span>
              <h2>Learning by owning real work.</h2>
              <p>
                My path has moved from network security and teaching into
                systems engineering for infrastructure that people and
                businesses rely on.
              </p>
              <div className="education-card">
                <GraduationCap size={24} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span>Education</span>
                  <strong>BS, Computer Science</strong>
                  <p>San Diego State University · 2025</p>
                </div>
              </div>
            </div>

            <div className="timeline">
              {experiences.map((experience, index) => (
                <article className="timeline__item" key={`${experience.role}-${experience.period}`} data-reveal>
                  <div className="timeline__marker">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="timeline__content">
                    <div className="timeline__meta">
                      <span>{experience.period}</span>
                      <span>
                        <MapPin size={13} aria-hidden="true" />
                        {experience.location}
                      </span>
                    </div>
                    <h3>{experience.role}</h3>
                    <p className="timeline__organization">
                      {experience.organization}
                    </p>
                    <p>{experience.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--paper skills" id="skills">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="section-kicker">Capabilities</span>
                <h2>A systems view of the stack.</h2>
              </div>
              <p>
                I am most interested in the boundaries between applications,
                infrastructure, automation, and the teams responsible for
                keeping everything moving.
              </p>
            </div>

            <div className="skills__grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card" key={group.title} data-reveal>
                  <div className="skill-card__icon" aria-hidden="true">
                    {index === 0 && <Building2 />}
                    {index === 1 && <Bot />}
                    {index === 2 && <Network />}
                    {index === 3 && <Sparkles />}
                  </div>
                  <span className="skill-card__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul>
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="foundation" data-reveal>
              <div className="foundation__icon">
                <Network aria-hidden="true" />
              </div>
              <div>
                <span>Security as a foundation</span>
                <h3>Useful context, not the whole story.</h3>
              </div>
              <p>
                CCDC, firewall platforms, Splunk, wireless security, and
                incident response taught me to think about failure modes early.
                That background now informs how I approach infrastructure and
                automation.
              </p>
            </div>
          </div>
        </section>

        <section className="section leadership" id="leadership">
          <div className="container">
            <div className="leadership__heading" data-reveal>
              <span className="section-kicker section-kicker--dark">
                Leadership & community
              </span>
              <h2>I want to grow into the kind of engineer teams trust.</h2>
              <p>
                That starts with taking responsibility, sharing what I know,
                listening carefully, and helping the people around me do their
                best work.
              </p>
            </div>

            <div className="leadership__grid">
              {leadership.map((item, index) => (
                <article className="leadership-card" key={item.title} data-reveal>
                  <div className="leadership-card__top">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {index === 0 || index === 1 ? (
                      <Users size={22} strokeWidth={1.5} aria-hidden="true" />
                    ) : index === 2 ? (
                      <GraduationCap
                        size={22}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ) : (
                      <BriefcaseBusiness
                        size={22}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3>{item.title}</h3>
                  <p className="leadership-card__organization">
                    {item.organization}
                  </p>
                  <p>{item.description}</p>
                  <span className="leadership-card__period">{item.period}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--paper lab">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="section-kicker">Lab & writing</span>
                <h2>Small projects, real curiosity.</h2>
              </div>
              <p>
                A few public artifacts from the security and computer-science
                work that helped build my technical foundation.
              </p>
            </div>
            <div className="lab__grid">
              {labs.map((item, index) => (
                <a
                  className="lab-card"
                  href={item.href}
                  key={item.title}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  data-reveal
                >
                  <div className="lab-card__meta">
                    <span>{item.type}</span>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="lab-card__action">
                    {item.action}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact__mesh" aria-hidden="true" />
          <div className="container contact__inner">
            <div data-reveal>
              <span className="section-kicker section-kicker--contact">
                Let&apos;s connect
              </span>
              <h2>
                Infrastructure, AI, or
                <br />
                an interesting problem?
              </h2>
            </div>
            <div className="contact__aside" data-reveal>
              <p>
                I am always interested in meeting thoughtful engineers and
                learning about the systems they are building.
              </p>
              <a className="contact__email" href="mailto:eli.mishriki@gmail.com">
                <Mail size={21} strokeWidth={1.7} aria-hidden="true" />
                eli.mishriki@gmail.com
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <div className="contact__links">
                {externalLinks
                  .filter((link) => link.label !== "Email")
                  .map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                      <ChevronRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                <a href="/eli-mishriki-resume.pdf">
                  Résumé
                  <ChevronRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div>
            <span className="wordmark__mark">EM</span>
            <p>Eli Mishriki · Systems Engineer</p>
          </div>
          <p>Built with care in San Diego.</p>
          <a href="#top">
            Back to top
            <ArrowDown
              className="back-to-top__icon"
              size={14}
              aria-hidden="true"
            />
          </a>
        </div>
      </footer>
    </>
  );
}
