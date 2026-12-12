const safeUrl = (url) => (/^https?:\/\//i.test(url || "") ? url : null);

export default function ProjectCard({ project }) {
  const {
    title,
    description,
    techStack = [],
    imageUrl,
    githubUrl,
    liveUrl,
    featured,
  } = project;

  return (
    <article className="project-card">
      {safeUrl(imageUrl) || imageUrl?.startsWith("/") ? (
        <img src={imageUrl} alt={`${title} screenshot`} loading="lazy" />
      ) : null}
      <div className="project-body">
        <h3>
          {title} {featured && <span className="tag">Featured</span>}
        </h3>
        <p>{description}</p>
        <div className="tags">
          {techStack.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <div className="project-links">
          {safeUrl(githubUrl) && (
            <a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          )}
          {safeUrl(liveUrl) && (
            <a href={liveUrl} target="_blank" rel="noreferrer">Live demo</a>
          )}
        </div>
      </div>
    </article>
  );
}