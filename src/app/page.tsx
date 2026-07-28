import Image from "next/image";
import {
  experiences,
  navigation,
  personalLinks,
  projects,
  skills,
  updates,
} from "@/content/portfolio";

const tickerText =
  "CURRENTLY: SYSTEM ENGINEER @ LPL FINANCIAL // BUILDING INFRASTRUCTURE, AUTOMATION, AND APPLIED AI";

export default function Home() {
  return (
    <div className="page-shell" id="home">
      <header className="masthead">
        <div className="utility-bar">
          <span>HTTP://MISHRIKI.ORG/ELI/</span>
          <span>PERSONAL HOMEPAGE v2.0</span>
        </div>

        <div className="masthead__title">
          <div>
            <p className="site-label">WELCOME TO</p>
            <h1>ELI MISHRIKI&apos;S HOME PAGE</h1>
            <p className="subtitle">
              SYSTEMS ENGINEER // SAN DIEGO, CA
              <span className="terminal-cursor" aria-hidden="true">
                _
              </span>
            </p>
          </div>
          <div className="masthead__status">
            <span className="status-led" aria-hidden="true" />
            ONLINE
          </div>
        </div>

        <div className="ticker">
          <strong>[LATEST]</strong>
          <div className="ticker__window" aria-hidden="true">
            <div className="ticker__track">
              <span>{tickerText}&nbsp;&nbsp;&nbsp;***&nbsp;&nbsp;&nbsp;</span>
              <span>{tickerText}&nbsp;&nbsp;&nbsp;***&nbsp;&nbsp;&nbsp;</span>
            </div>
          </div>
        </div>
      </header>

      <div className="site-grid">
        <aside className="sidebar" aria-label="Site information">
          <section className="sidebar-block photo-block">
            <h2 className="sidebar-title">/WEBMASTER</h2>
            <a
              className="portrait-link"
              href="/eli-mishriki.jpg"
              target="_blank"
              rel="noreferrer"
              aria-label="View Eli Mishriki's full graduation photo"
            >
              <Image
                className="portrait"
                src="/eli-mishriki-portrait.webp"
                alt="Eli Mishriki in SDSU graduation attire"
                width={480}
                height={640}
                priority
                sizes="(max-width: 680px) 112px, 146px"
              />
            </a>
            <p className="file-note">ELI_MISHRIKI.JPG</p>
            <a
              className="small-link"
              href="/eli-mishriki.jpg"
              target="_blank"
              rel="noreferrer"
            >
              [VIEW FULL PHOTO]
            </a>
          </section>

          <nav className="sidebar-block directory" aria-label="Directory">
            <h2 className="sidebar-title">/DIRECTORY</h2>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <span aria-hidden="true">[+]</span>{" "}
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <section className="sidebar-block system-status" id="status">
            <h2 className="sidebar-title">/CURRENT_STATUS</h2>
            <dl>
              <div>
                <dt>STATE</dt>
                <dd>
                  <span className="status-led status-led--small" aria-hidden="true" />{" "}
                  ONLINE
                </dd>
              </div>
              <div>
                <dt>ROLE</dt>
                <dd>SYSTEM ENGINEER</dd>
              </div>
              <div>
                <dt>ORG</dt>
                <dd>LPL FINANCIAL</dd>
              </div>
              <div>
                <dt>UPTIME</dt>
                <dd>99.98%</dd>
              </div>
            </dl>
          </section>

          <div className="best-viewed">
            <strong>BEST VIEWED AT</strong>
            <span>1024 × 768</span>
            <small>OR ANYTHING ELSE</small>
          </div>
        </aside>

        <main id="main-content" className="main-column">
          <section className="panel" id="about">
            <div className="panel__title">
              <h2>ABOUT ME</h2>
              <span>ABOUT.TXT</span>
            </div>
            <div className="panel__body intro">
              <p>
                Systems engineer focused on infrastructure, automation, and
                applied AI. I like owning hard problems, helping teams, and
                building useful systems.
              </p>
              <div className="ascii-divider" aria-hidden="true">
                +----------------------------------------------+
              </div>
              <p className="current-line">
                <strong>NOW:</strong> infrastructure migrations + AI-assisted
                design
              </p>
              <p className="current-line">
                <strong>NEXT:</strong> deeper systems work + technical
                leadership
              </p>
            </div>
          </section>

          <section className="panel system-log" aria-labelledby="system-log-title">
            <div className="panel__title">
              <h2 id="system-log-title">SYSTEM.LOG</h2>
              <span>PUBLIC METRICS</span>
            </div>
            <div className="panel__body">
              <ul className="log-line">
                <li>
                  <strong>8+</strong> MIGRATIONS
                </li>
                <li>
                  <strong>200+</strong> VMS
                </li>
                <li>
                  <strong>1,000+</strong> CONFIGURATIONS
                </li>
                <li>
                  <strong>80,000+</strong> ADVISORS
                </li>
              </ul>
            </div>
          </section>

          <section className="panel" id="experience">
            <div className="panel__title">
              <h2>WORK EXPERIENCE</h2>
              <span>EXPERIENCE.DAT</span>
            </div>
            <div className="table-wrap">
              <table className="data-table experience-table">
                <caption className="sr-only">
                  Eli Mishriki&apos;s work experience
                </caption>
                <thead>
                  <tr>
                    <th scope="col">PERIOD</th>
                    <th scope="col">ROLE / ORGANIZATION</th>
                    <th scope="col">NOTES</th>
                  </tr>
                </thead>
                <tbody>
                  {experiences.map((experience) => (
                    <tr key={`${experience.role}-${experience.period}`}>
                      <td data-label="PERIOD">
                        <time>{experience.period}</time>
                      </td>
                      <td data-label="ROLE / ORG">
                        <strong>{experience.role}</strong>
                        <span>{experience.organization}</span>
                      </td>
                      <td data-label="NOTES">{experience.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="panel" id="projects">
            <div className="panel__title">
              <h2>PROJECT ARCHIVE</h2>
              <span>3 RECORDS FOUND</span>
            </div>
            <div className="table-wrap">
              <table className="data-table project-table">
                <caption className="sr-only">
                  Selected projects by Eli Mishriki
                </caption>
                <thead>
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">PROJECT</th>
                    <th scope="col">STATUS / DATE</th>
                    <th scope="col">DETAILS</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.id}>
                      <td data-label="ID" className="project-id">
                        {project.id}
                      </td>
                      <td data-label="PROJECT">
                        <strong>{project.name}</strong>
                        <span>{project.technologies}</span>
                      </td>
                      <td data-label="STATUS / DATE">
                        <span
                          className={`record-status record-status--${project.status.toLowerCase()}`}
                        >
                          {project.status}
                        </span>
                        <time dateTime={project.updated}>{project.updated}</time>
                      </td>
                      <td data-label="DETAILS">
                        <p>{project.description}</p>
                        <div className="project-links">
                          <a
                            href={project.primaryLink.href}
                            target={
                              project.primaryLink.external
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              project.primaryLink.external
                                ? "noreferrer"
                                : undefined
                            }
                          >
                            [{project.primaryLink.label}]
                          </a>
                          {project.source.href ? (
                            <a
                              href={project.source.href}
                              target={
                                project.source.external
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                project.source.external
                                  ? "noreferrer"
                                  : undefined
                              }
                            >
                              [{project.source.label}]
                            </a>
                          ) : (
                            <span>[SOURCE: {project.source.label}]</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="panel" id="skills">
            <div className="panel__title">
              <h2>SKILLS</h2>
              <span>SKILLS.CFG</span>
            </div>
            <div className="table-wrap">
              <table className="data-table skills-table">
                <caption className="sr-only">
                  Eli Mishriki&apos;s technical skills
                </caption>
                <thead>
                  <tr>
                    <th scope="col">CATEGORY</th>
                    <th scope="col">TOOLS / INTERESTS</th>
                  </tr>
                </thead>
                <tbody>
                  {skills.map((skill) => (
                    <tr key={skill.category}>
                      <th scope="row" data-label="CATEGORY">
                        <span>{skill.category}</span>
                      </th>
                      <td data-label="TOOLS / INTERESTS">{skill.items}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="panel download-panel" id="resume">
            <div className="panel__title">
              <h2>RESUME</h2>
              <span>DOWNLOAD AREA</span>
            </div>
            <div className="panel__body download-row">
              <div>
                <strong>ELI_MISHRIKI_RESUME.PDF</strong>
                <span>PDF / 125 KB / 1 PAGE</span>
              </div>
              <a
                className="bevel-button"
                href="/eli-mishriki-resume.pdf"
                download
              >
                DOWNLOAD RESUME
              </a>
            </div>
          </section>

          <section className="panel" id="updates">
            <div className="panel__title">
              <h2>RECENT UPDATES</h2>
              <span>CHANGELOG.TXT</span>
            </div>
            <div className="panel__body">
              <ul className="updates-list">
                {updates.map((update) => (
                  <li key={update.date}>
                    <time dateTime={update.date}>{update.date}</time>
                    <span aria-hidden="true">::</span>
                    <span>{update.message}</span>
                    {update.isNew ? <strong>NEW!</strong> : null}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="two-panel-row">
            <section className="panel" id="contact">
              <div className="panel__title">
                <h2>CONTACT</h2>
                <span>GUESTBOOK</span>
              </div>
              <div className="panel__body contact-copy">
                <p>Have an infrastructure, AI, or systems problem?</p>
                <a
                  className="bevel-button"
                  href="mailto:eli.mishriki@gmail.com"
                >
                  SEND EMAIL
                </a>
              </div>
            </section>

            <section className="panel" id="links">
              <div className="panel__title">
                <h2>PERSONAL LINKS</h2>
                <span>BOOKMARKS.HTM</span>
              </div>
              <div className="panel__body">
                <ul className="link-list">
                  {personalLinks.map((link) => (
                    <li key={link.label}>
                      <span aria-hidden="true">&gt;</span>{" "}
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer" : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </main>
      </div>

      <footer className="site-footer">
        <div>
          <span>LAST UPDATED: 2026-07-27</span>
          <span>MADE WITH HTML / CSS / TYPESCRIPT</span>
        </div>
        <div>
          <span className="visitor-counter">
            VISITOR: 000042
          </span>
          <a href="#home">[BACK TO TOP]</a>
        </div>
      </footer>
    </div>
  );
}
