import { optimize } from "../utils/cloudinary";
const isHttp = (u) => /^https?:\/\//i.test(u || "");
const isImg = (u) => isHttp(u) || (u || "").startsWith("/");

export default function ProjectRow({ project, reverse = false }) {
  const { title, description, techStack = [], githubUrl, liveUrl, images = [], imageUrl } = project;

  // New screenshots first, then the old single image, no duplicates, max 2 shown
  const shots = [...new Set([...images, imageUrl])].filter(isImg).slice(0, 2);

  return (
    <article className={`project-row${reverse ? " reverse" : ""}`}>
      <div className="pr-card pr-info">
        <div className="pr-head">
          <h3 className="pr-title">{title}</h3>
          <div className="pr-actions">
            {isHttp(githubUrl) && (
              <a className="action" href={githubUrl} target="_blank" rel="noreferrer">
                <span className="action-icon">↗</span>
                <span>GitHub</span>
              </a>
            )}
            {isHttp(liveUrl) && (
              <a className="action" href={liveUrl} target="_blank" rel="noreferrer">
                <span className="action-icon">↗</span>
                <span>Live demo</span>
              </a>
            )}
          </div>
        </div>
        <p className="pr-desc">{description}</p>
        <div className="tags pr-tags">
          {techStack.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>

      <div className="pr-card pr-gallery">
        <div className="pr-head">
          <h3 className="pr-title">Preview</h3>
        </div>
        <div className="pr-shots">
          {shots.length > 0 ? (
            shots.map((src, i) => (
              <div className="shot" key={src}>
                <img src={optimize(src, 900)} alt={`${title} screenshot ${i + 1}`} loading="lazy" />
              </div>
            ))
          ) : (
            <div className="shot shot-empty">
              <span>{title.charAt(0).toUpperCase()}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}