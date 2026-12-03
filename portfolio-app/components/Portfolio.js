import ProjectCard from "./ProjectCard";

const root = "/is117-personal-portfolio";
const base = `${root}/portfolio`;

const projects = [
  {
    title: "THE EDIT",
    status: "Initial storefront completed",
    type: "T-shirt Brand Studio Project",
    description:
      "THE EDIT is a minimalist white T-shirt brand concept designed for young professionals who value simple and versatile everyday style.",
    contributions: [
      "Researched UNIQLO, Everlane, and COS.",
      "Compared different visual design approaches.",
      "Selected a modernist brand direction.",
      "Documented audience hypotheses and design decisions.",
      "Developed user stories and participated in peer review.",
    ],
    decision:
      "I selected a modernist design because its clean typography, neutral colors, and simple layout support a professional brand identity.",
    skills:
      "Competitor research, audience analysis, documentation, requirements gathering, and web development.",
    progress:
      "The initial storefront, brand identity, and style guide are completed. Further shopping-flow improvements and verification are planned. This is a classroom prototype, not a real online store.",
    website:
      "https://grrvbwpv6g-create.github.io/is117-brand-studio/",
    repository:
      "https://github.com/grrvbwpv6g-create/is117-brand-studio",
    evidence:
      "https://github.com/grrvbwpv6g-create/is117-brand-studio/blob/main/SPEC.md",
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
      "My research contribution and positioning analysis are completed. Further website development and customer validation are planned. Persona hypotheses have not been validated through customer interviews.",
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
        CSS styling, Next.js configuration, and
        implementation instructions.
      </p>

      <p>
        My responsibilities include reviewing the content,
        understanding the code, testing both layouts,
        and deciding which version best supports the
        needs of a hiring manager.
      </p>

      <div className="note">
        Testing and peer review results will be documented
        in the Build A/B record after the checks are
        completed.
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

        <a href="#profiles">Profiles & Code</a>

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
        </p>
      </footer>
    </div>
  );
}