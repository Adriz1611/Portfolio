import LabNotebook from "@/components/LabNotebook";
import {
  certifications,
  experiences,
  projects,
  skillsData,
} from "@/data/portfolio";
import ThemeSwitch from "@/components/ThemeSwitch";

function Record({ item, showDate = true }) {
  return (
    <article className="record">
      <div className="record-heading">
        {showDate && <p className="date">{item.period}</p>}
        <h3>{item.title}</h3>
        <p className="subtitle">{item.subtitle}</p>
      </div>
      <div className="record-detail">
        <p>{item.description}</p>
        <p className="tools">{item.badges.join(" · ")}</p>
        {item.href && <a href={item.href}>Visit {item.title} ↗</a>}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="journal">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <a className="brand" href="#main">
          $_ Adriz
        </a>
        <nav aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#lab">Homelab</a>
        </nav>
        <ThemeSwitch />
      </header>
      <main id="main">
        <section className="cover">
          <div className="byline">
            <span>Adrij Bhadra</span>
            <span>Personal engineering journal</span>
          </div>
          <div className="spread">
            <div className="headline">
              <h1>
                This is <em>Adrij!</em>
              </h1>
              <p className="deck">A generalist who codes.</p>
              <p>
                I’m a software engineer at LTM in Bengaluru. After work, you’ll
                usually find me with an Ubuntu terminal open.
              </p>
            </div>
            <figure className="portrait">
              <div className="print">
                <div className="sun" aria-hidden="true" />
                <img
                  src="/journal/cutout.webp"
                  width="768"
                  height="874"
                  fetchPriority="high"
                  alt="Adrij Bhadra"
                />
              </div>
              <figcaption>
                Adrij Bhadra <span>Bengaluru, India</span>
              </figcaption>
            </figure>
          </div>
          <div className="contents">
            <a href="#work">Selected projects ↓</a>
            <a href="#about">About Adrij ↓</a>
            <a href="/Adrij_resume.pdf">Résumé PDF ↗</a>
          </div>
        </section>
        <section id="experience">
          <span className="label">01 / Experience</span>
          <div className="career">
            <div>
              <h2>
                At LTM<span>.</span>
              </h2>
              <p className="lead">Software Engineer</p>
              <p>Full-time · Bengaluru, Karnataka, India</p>
            </div>
            <dl>
              <div>
                <dt>November — present</dt>
                <dd>Software Engineer</dd>
                <dd>Bengaluru</dd>
              </div>
              <div>
                <dt>August — October · Three months</dt>
                <dd>Graduate Engineer Trainee</dd>
                <dd>Bhubaneswar, Odisha, India</dd>
              </div>
            </dl>
          </div>
          <h3 className="subhead">Earlier work</h3>
          {experiences.map((item) => (
            <Record key={item.title} item={item} />
          ))}
        </section>
        <section id="work">
          <span className="label">02 / Selected work</span>
          <h2>
            Project files<span>.</span>
          </h2>
          {projects.map((item) => (
            <Record key={item.title} item={item} showDate={false} />
          ))}
        </section>
        <section id="lab">
          <span className="label">03 / Infrastructure</span>
          <h2>
            The home lab<span>.</span>
          </h2>
          <p className="lab-intro">
            Ubuntu is my daily driver. At home, I use a server and a Raspberry
            Pi to try out self-hosted services and automate the repetitive bits.
          </p>
          <LabNotebook />
        </section>
        <section id="about">
          <span className="label">04 / About</span>
          <h2>
            Generalist at heart<span>.</span>
          </h2>
          <div className="about-reading">
            <div>
              <p className="about-intro">
                I like the messy problems. The kind where you have 20 browser
                tabs open and Stack Overflow isn’t helping.
              </p>
              <p>
                I enjoy helping people figure things out, from spinning up
                servers to training models. Most of my time goes into full-stack
                development, DevOps and generative AI.
              </p>
            </div>
            <div className="about-index">
              <details>
                <summary>Education</summary>
                <p>
                  B.Tech in Computer Science and Business Systems, SRM Institute
                  of Science and Technology, New Delhi. My fourth-year CGPA was
                  8.89/10.
                </p>
              </details>
              <details id="skills">
                <summary>Engineering toolkit</summary>
                <dl className="skills">
                  {[
                    ...skillsData,
                    {
                      title: "Also in my stack",
                      items: [
                        "HTML5",
                        "CSS3",
                        "Redis",
                        "GitHub Actions",
                        "Jenkins",
                        "Terraform",
                        "OpenAI",
                      ],
                    },
                  ].map((g) => (
                    <div key={g.title}>
                      <dt>{g.title}</dt>
                      <dd>{g.items.join(" · ")}</dd>
                    </div>
                  ))}
                </dl>
              </details>
              <details>
                <summary>A line I come back to</summary>
                <blockquote>
                  “Jack of all trades is master of none, but oftentimes better
                  than a master of one.”
                </blockquote>
                <p>I remind myself of this when imposter syndrome kicks in.</p>
              </details>
            </div>
          </div>
        </section>
        <section id="community">
          <span className="label">05 / Community &amp; learning</span>
          <h2>
            Outside the lab<span>.</span>
          </h2>
          <div className="gdg-feature">
            <figure className="gdg-photo">
              <img
                src="/journal/gdg.webp"
                width="768"
                height="954"
                loading="lazy"
                alt="Adrij wearing his GDG web development shirt, with the graphic on the back visible"
              />
            </figure>
            <div className="gdg-story">
              <p className="date">August 2024 — May 2025</p>
              <h3>Web Development Lead</h3>
              <p className="subtitle">GDG Club SRMIST Delhi</p>
              <p>
                I led web development initiatives and mentored students in
                modern web technologies. We organised workshops, hackathons and
                technical events for the developer community.
              </p>
              <dl className="gdg-stats">
                <div>
                  <dt>Events</dt>
                  <dd>5+</dd>
                </div>
                <div>
                  <dt>Students</dt>
                  <dd>300+</dd>
                </div>
              </dl>
            </div>
          </div>
          <h3 className="subhead">Certifications</h3>
          {certifications.map((item) => (
            <Record key={item.title} item={item} />
          ))}
        </section>
      </main>
      <footer id="contact">
        <h2>
          Write to Adrij<span>.</span>
        </h2>
        <a className="contact-email" href="mailto:adrijbhadra@gmail.com">
          adrijbhadra@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <div className="colophon">
          <a className="brand" href="#main" aria-label="Adriz, back to top">
            $_ Adriz ↑
          </a>
          <nav aria-label="Professional links">
            <a href="https://github.com/Adriz1611">GitHub</a>
            <a href="https://www.linkedin.com/in/adrijbhadra/">LinkedIn</a>
            <a href="/Adrij_resume.pdf">Résumé PDF</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
