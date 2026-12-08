
export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <span className="status">{project.status}</span>

      <h3>{project.title}</h3>

      <p>
        <strong>Project type:</strong> {project.type}
      </p>

      <h4>Quick Access to Project Evidence</h4>

      <div className="project-evidence">
        {project.article && (
          <a className="button" href={project.article}>
            Read Final Project Article
          </a>
        )}

        <a className="button" href={project.website}>
          View {project.title} Website
        </a>

        <a className="button" href={project.repository}>
          View {project.title} Repository
        </a>

        <a className="button" href={project.evidence}>
          View My Contribution Evidence
        </a>
      </div>

      <h4>Project Overview</h4>
      <p>{project.description}</p>

      <h4>My Individual Contributions</h4>

      <ul>
        {project.contributions.map((contribution) => (
          <li key={contribution}>{contribution}</li>
        ))}
      </ul>

      <h4>Design Decision</h4>
      <p>{project.decision}</p>

      <h4>Skills Demonstrated</h4>
      <p>{project.skills}</p>

      <h4>Completed and Planned Work</h4>
      <p>{project.progress}</p>
    </article>
  );
}
