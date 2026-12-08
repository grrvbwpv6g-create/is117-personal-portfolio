
import ProjectCard from "./ProjectCard";

const root = "/is117-personal-portfolio";
const base = `${root}/portfolio`;

const projects = [
  {
    title: "THE EDIT",
    status: "Storefront Implementation Completed",
    type: "Individual T-shirt Brand Studio Project",
    description:
      "THE EDIT is a minimalist white T-shirt brand designed for young professionals who value simple, versatile, and polished everyday style. The project includes two interactive storefront versions, automatic total calculation, demo checkout, and saved order recovery after refreshing the website.",
    contributions: [
      "Researched UNIQLO, Everlane, and COS.",
      "Compared different visual design approaches.",
      "Selected a modernist brand identity.",
      "Developed five user stories and acceptance checks.",
      "Worked on two storefront versions with AI assistance.",
      "Selected Version A as the final storefront.",
      "Requested and evaluated independent classmate feedback.",
      "Implemented usability improvements with AI assistance.",
      "Reviewed automated testing and deployment results.",
      "Documented project decisions, results, and limitations.",
    ],
    decision:
      "I selected Version A because its product-first layout provides quick access to price, size, quantity, and checkout controls. Although my reviewer preferred Version B, I retained Version A and implemented her suggestions to improve quantity selection and checkout visibility.",
    skills:
      "Competitor research, business analysis, requirements gathering, HTML, CSS, JavaScript, usability testing, and project documentation.",
    progress:
      "Both storefront versions, demo checkout, saved order recovery, and peer-requested improvements are implemented. Fourteen automated browser tests were reported as passing. The reviewer completed a shopping retry. Testing evidence, peer feedback, and remaining limitations are documented in the final project article. This is a classroom prototype, not a real online store.",
    article:
      "https://grrvbwpv6g-create.github.io/is117-personal-portfolio/the-edit.html",
    website:
      "https://grrvbwpv6g-create.github.io/is117-brand-studio/shop-a.html",
    repository:
      "https://github.com/grrvbwpv6g-create/is117-brand-studio",
    evidence:
      "https://grrvbwpv6g-create.github.io/is117-brand-studio/improve.html",
  },
  {
    title: "CAMPUS LOOP",
    status: "In Progress",
    type: "Group Business Project",
    description:
      "CAMPUS LOOP is a proposed backpack brand focused on the everyday needs of university students, particularly commuters.",
    contributions: [
      "Researched the Fjällräven Kånken backpack.",
      "Compared two business positioning alternatives.",
      "Supported the practical campus backpack direction.",
      "Developed two student persona hypotheses.",
      "Documented research findings and participated in peer review.",
    ],
    decision:
      "I supported a practical backpack direction because it connects the proposed product to students' everyday campus needs.",
    skills:
      "Business research, requirements analysis, teamwork, customer understanding, and documentation.",
    progress:
  "My research contribution and positioning analysis are completed. An independent outside-classmate review was requested, but no response was received. Independent feedback and follow-up improvement testing remain pending. Persona hypotheses have not been validated through customer interviews.",
    website:
      "https://mfnu906-ship-it.github.io/is117-group-business/research.html",
    repository:
      "https://github.com/mfnu906-ship-it/is117-group-business",
    evidence:
      "https://github.com/mfnu906-ship-it/is117-group-business/blob/main/ghazia-member-2-contribution.md",
  },
];

function Projects() {
  return (
    <section id="projects">
      <h2>Featured Projects</h2>

      <p>
        Explore my coursework, design decisions,
        individual contributions, and project evidence.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <h2>About Me</h2>

      <p>
        I am an Information Systems student at the
        New Jersey Institute of Technology, specializing
        in Business Analytics. I am interested in
        business analysis, project management, and
        using technology to improve business processes.
      </p>

      <h3>Education</h3>

      <p>
        <strong>New Jersey Institute of Technology</strong>
        <br />
        BA in Information Systems
        <br />
        Specialization: Business Analytics
        <br />
        Expected graduation: Fall 2027
      </p>

      <p>
        <strong>Middlesex College</strong>
        <br />
        Associate of Science in Computer Science
        <br />
        Graduated: May 2025
      </p>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <h2>Professional Skills and Experience</h2>

      <h3>Skills</h3>

      <ul>
        <li>Business and requirements analysis</li>
        <li>Research and documentation</li>
        <li>Business process understanding</li>
        <li>HTML, CSS, and GitHub coursework</li>
        <li>Teamwork and communication</li>
        <li>Customer service and leadership</li>
      </ul>

      <h3>Professional Experience</h3>

      <p>
        <strong>Customer Service Lead — Burlington</strong>
      </p>

      <p>
        My retail experience has helped me develop
        leadership, communication, problem-solving,
        and customer service skills.
      </p>
    </section>
  );
}

function Resume() {
  return (
    <section id="resume">
      <h2>Résumé</h2>

      <p>
        View my public résumé draft to learn more about
        my education, experience, and qualifications.
      </p>

      <a className="button" href={`${root}/Resume.pdf`}>
        View Résumé
      </a>

      <a
        className="button"
        href={`${root}/Resume.pdf`}
        download
      >
        Download Résumé
      </a>
    </section>
  );
}

function Profiles() {
  return (
    <section id="profiles">
      <h2>Professional Profiles and Code</h2>

      <p>
        Connect with me and explore the repositories
        supporting my portfolio.
      </p>

      <a
        className="button"
        href="https://www.linkedin.com/in/ghazia-javed-57a8023aa"
      >
        LinkedIn
      </a>

      <a
        className="button"
        href="https://github.com/grrvbwpv6g-create"
      >
        GitHub
      </a>

      <h3>Project Repositories</h3>

      <ul>
        <li>
          <a href={projects[0].repository}>
            THE EDIT Repository
          </a>
        </li>

        <li>
          <a href={projects[1].repository}>
            CAMPUS LOOP Repository
          </a>
        </li>

        <li>
          <a href="https://github.com/grrvbwpv6g-create/is117-personal-portfolio">
            Personal Portfolio Repository
          </a>
        </li>
      </ul>
    </section>
  );
}

function Contributions() {
  return (
    <section id="contributions">
      <h2>My Work and AI Assistance</h2>

      <p>
        I selected the portfolio direction, compared
        two layouts, documented my project contributions,
        and set up the development environment using
        GitHub Codespaces.
      </p>

      <p>
        I used ChatGPT to help generate React components,
        CSS styling, Next.js configuration,
        implementation instructions, and project
        documentation.
      </p>

      <p>
        My responsibilities include reviewing the content,
        understanding the code, testing both layouts,
        evaluating peer feedback, and deciding which
        version best supports the needs of a hiring manager.
      </p>

      <div className="note">
        <p>
          Portfolio testing, peer feedback, implemented
          improvements, and reviewer confirmation are
          documented in the Build A/B and Improve records.
        </p>

        <p>
          <a href={`${root}/build.html`}>
            View Build A/B Record
          </a>
        </p>

        <p>
          <a href={`${root}/improve.html`}>
            View Portfolio Improvement Record
          </a>
        </p>

        <p>
          <a href={`${root}/the-edit.html`}>
            Read THE EDIT Final Project Article
          </a>
        </p>
      </div>
    </section>
  );
}

export default function Portfolio({ version }) {
  const projectFirst = version === "A";

  return (
    <div
      className={
        projectFirst ? "project-first" : "career-first"
      }
    >
      <header>
        <h1>Ghazia Javed</h1>
        <p>Information Systems Student at NJIT</p>
        <p>Aspiring Business Analyst</p>

        <p>
          Version {version} —{" "}
          {projectFirst ? "Project-First" : "Career-First"}
        </p>
      </header>

      <nav aria-label="Main navigation">
        {projectFirst ? (
          <>
            <a href="#projects">Projects</a>
            <a href={`${root}/Resume.pdf`}>Résumé</a>
            <a href="#about">About</a>
          </>
        ) : (
          <>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href={`${root}/Resume.pdf`}>Résumé</a>
            <a href="#projects">Projects</a>
          </>
        )}

        <a href="#profiles">Profiles &amp; Code</a>
<a href={`${root}/portfolio-final.html`}>
  Portfolio Final Article
</a>
        <a href={`${root}/the-edit.html`}>
          THE EDIT
        </a>

        <a
          href={`${base}/version-${projectFirst ? "b" : "a"}/`}
        >
          View Version {projectFirst ? "B" : "A"}
        </a>
      </nav>

      <main>
        {projectFirst ? (
          <>
            <Projects />
            <Skills />
            <Resume />
            <About />
          </>
        ) : (
          <>
            <About />
            <Skills />
            <Resume />
            <Projects />
          </>
        )}

        <Profiles />
        <Contributions />
      </main>

      <footer>
        <p>Ghazia Javed | IS117 Personal Portfolio</p>

        <p>
          <a href={`${root}/index.html`}>Project Record</a>
          {" | "}
          <a href={`${root}/plan.html`}>Portfolio Plan</a>
          {" | "}
          <a href={`${root}/improve.html`}>Improve</a>
          {" | "}
          <a href={`${root}/the-edit.html`}>
            THE EDIT Final Article
          </a>
        </p>
      </footer>
    </div>
  );
}
