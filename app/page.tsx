import Image from "next/image";

export default function Home() {
  return (
    <main className="site">
      <nav className="navbar">
        <div className="navLeft">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="brandBlock" href="#">
          <span className="brandName">DANIELA BURGOS</span>
          <span className="brandRole">WEB DESIGN & DEVELOPMENT</span>
        </a>

        <a className="navButton" href="#contact">
          Start a Project <span>↗</span>
        </a>
      </nav>

      <section className="hero">
        <div className="heroContent">
          <h1>
            OUR WORK
            <br />
            AMPLIFIES
            <span>your ideas</span>
          </h1>

          <a className="heroButton" href="#work">
            View Selected Work <span>↓</span>
          </a>
        </div>
      </section>

      <section className="whatIDo">
        <div className="whatIDoImage">
          <Image
            src="/images/web-design-process.jpg"
            alt="Web design process"
            fill
            priority
            className="whatIDoPhoto"
          />
        </div>

        <div className="whatIDoContent">
          <p className="sectionLabel lightLabel">WHAT I DO</p>

          <h2>
            WEB DESIGN,
            <br />
            DEVELOPMENT &
            <span>digital experiences.</span>
          </h2>

          <p className="whatIDoDescription">
            I design and develop custom websites that combine strategy,
            identity and technology to help brands and people communicate
            who they are with clarity and intention.
          </p>
        </div>
      </section>

      <section className="workSection" id="work">
        <div className="workHeader">
          <div>
            <p className="sectionLabel">SELECTED WORK</p>

            <h2>
              Three different visions.
              <span>Three unique experiences.</span>
            </h2>
          </div>

          <p className="workIntro">
            Each project is designed around its purpose, audience and the
            story it needs to communicate.
          </p>
        </div>

        <div className="projectsGrid">
          <article className="projectCard">
            <div className="projectHeading">
              <span className="projectNumber">01</span>

              <div className="projectTitleWrap">
                <h3>Golf Portfolio</h3>
                <p>
                  PERSONAL BRAND
                  <br />
                  ATHLETE PORTFOLIO
                </p>
              </div>

              <a
                className="projectArrow"
                href="https://daniela-golf-portfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Golf Portfolio"
              >
                ↗
              </a>
            </div>

            <div className="projectImage">
              <Image
                src="/images/golf-portfolio.jpg"
                alt="Daniela Burgos golf portfolio website"
                fill
                className="projectPhoto"
              />
            </div>

            <p className="projectDescription">
              A digital platform created to bring together my athletic story,
              competitive experience, goals and partnership opportunities in
              one clear and intentional space.
            </p>

            <a
              href="https://daniela-golf-portfolio.vercel.app/"
              className="projectLink"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project <span>↗</span>
            </a>
          </article>

          <article className="projectCard">
            <div className="projectHeading">
              <span className="projectNumber">02</span>

              <div className="projectTitleWrap">
                <h3>Professional Portfolio</h3>
                <p>
                  PERSONAL BRAND
                  <br />
                  PROFESSIONAL PORTFOLIO
                </p>
              </div>

              <a
                className="projectArrow"
                href="https://danielaburgos.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Professional Portfolio"
              >
                ↗
              </a>
            </div>

            <div className="projectImage">
              <Image
                src="/images/professional-portfolio.jpg"
                alt="Daniela Burgos professional portfolio website"
                fill
                className="projectPhoto"
              />
            </div>

            <p className="projectDescription">
              A professional portfolio designed to present experience,
              projects, skills and interests in a way that feels more personal
              and visual than a traditional resume.
            </p>

            <a
              href="https://danielaburgos.vercel.app/"
              className="projectLink"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project <span>↗</span>
            </a>
          </article>

          <article className="projectCard projectCardFeatured">
          <div className="projectHeading">
            <span className="projectNumber">03</span>

            <div className="projectTitleWrap">
              <h3>EntreManos</h3>
              <p>
                CLIENT PROJECT
                <br />
                CREATIVE STUDIO WEBSITE
              </p>
            </div>

            <a
              className="projectArrow"
              href="https://www.entre-manos.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open EntreManos website"
            >
              ↗
            </a>
          </div>

          <div className="projectImage">
            <Image
              src="/images/entremanos.jpg"
              alt="EntreManos creative studio website displayed on a desktop computer"
              fill
              className="projectPhoto"
            />
          </div>

          <p className="projectDescription">
            A custom website designed and developed for a creative studio in
            Mexico City, bringing together its identity, workshops and
            experiences in a warm, inviting and intuitive digital space.
          </p>

          <a
            href="https://www.entre-manos.com/"
            className="projectLink"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Project <span>↗</span>
          </a>
        </article>

        </div>
      </section>

      <section className="servicesSection" id="services">
        <p className="servicesTitle">SERVICES</p>

        <div className="servicesGrid">
          <article className="serviceItem">
            <div className="serviceIcon">⌨</div>

            <h3>WEB DESIGN & DEVELOPMENT</h3>

            <p>
              Custom websites that are responsive, functional and aligned with
              your brand and goals.
            </p>
          </article>

          <article className="serviceItem">
            <div className="serviceIcon">✎</div>

            <h3>BRANDING & IDENTITY</h3>

            <p>
              Visual identities that communicate who you are and connect with
              the right audience.
            </p>
          </article>

          <article className="serviceItem">
            <div className="serviceIcon">△</div>

            <h3>UI/UX DESIGN</h3>

            <p>
              Intuitive and strategic experiences that make every interaction
              simple and meaningful.
            </p>
          </article>
        </div>
      </section>

      {/* PROCESS */}
      <section className="processSection" id="process">
        <div className="processHeader">
          <p className="sectionLabel">MY APPROACH</p>

          <h2>
            Every website starts
            <span>with understanding.</span>
          </h2>

          <p>
            A clear process helps turn an idea into a digital experience that
            looks intentional, works beautifully and supports your goals.
          </p>
        </div>

        <div className="processSteps">
          <article className="processStep">
            <div className="processNumber">01</div>

            <div className="processContent">
              <h3>UNDERSTAND</h3>
              <p>
                We start with your story, your audience, your goals and what
                makes your project different.
              </p>
            </div>
          </article>

          <article className="processStep">
            <div className="processNumber">02</div>

            <div className="processContent">
              <h3>DEFINE</h3>
              <p>
                We establish the structure, visual direction and experience
                your website needs to communicate clearly.
              </p>
            </div>
          </article>

          <article className="processStep">
            <div className="processNumber">03</div>

            <div className="processContent">
              <h3>DESIGN</h3>
              <p>
                Your identity is translated into a thoughtful digital
                experience with its own visual personality.
              </p>
            </div>
          </article>

          <article className="processStep">
            <div className="processNumber">04</div>

            <div className="processContent">
              <h3>DEVELOP</h3>
              <p>
                The design becomes a responsive, functional website built for
                desktop, tablet and mobile.
              </p>
            </div>
          </article>

          <article className="processStep">
            <div className="processNumber">05</div>

            <div className="processContent">
              <h3>LAUNCH</h3>
              <p>
                We review the final experience, connect everything it needs and
                get your website ready to go live.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* ABOUT */}
      <section className="aboutSection" id="about">
        <div className="aboutTop">
          <p className="sectionLabel">ABOUT</p>

          <span className="aboutAsterisk">✦</span>
        </div>

        <div className="aboutGrid">
          <h2>
            Hi, I&apos;m
            <span>Daniela.</span>
          </h2>

          <div className="aboutCopy">
            <p className="aboutLead">
              I work at the intersection of design, technology and strategy.
            </p>

            <p>
              With a background in Information Science, I&apos;m interested in
              understanding what makes a person, brand or project different
              and translating that identity into a digital experience that
              feels clear, intentional and personal.
            </p>

            <p>
              I believe a website should do more than look good. It should
              communicate who you are, make it easy for people to understand
              what you offer and help move your goals forward.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contactSection" id="contact">
        <div className="contactTop">
          <p className="sectionLabel contactLabel">HAVE SOMETHING IN MIND?</p>

          <span className="contactNumber">LET&apos;S TALK </span>
        </div>

        <div className="contactMain">
          <h2>
            Let&apos;s build
            <span>something together.</span>
          </h2>

          <p>
            Tell me about your business, brand or idea and let&apos;s explore
            what kind of digital experience we can create for it.
          </p>

          <div className="contactActions">
            <a
              className="contactButton"
              href="https://wa.me/17067314454"
              target="_blank"
              rel="noreferrer"
            >
              Start a Project <span>↗</span>
            </a>

            <a
              className="contactEmail"
              href="mailto:dany.burgos2003@gmail.com"
            >
              Email Me <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <strong>DANIELA BURGOS</strong>
          <span>WEB DESIGN & DEVELOPMENT</span>
        </div>

        <p>Mexico City · Available for projects worldwide</p>

        <a href="#">Back to top ↑</a>
      </footer>
    </main>
  );
}