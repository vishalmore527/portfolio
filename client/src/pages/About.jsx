import usePageTitle from "../hooks/usePageTitle";

const skills = ["JavaScript", "React", "Node.js", "Express", "MongoDB", "Git", "HTML & CSS"];

export default function About() {
  usePageTitle("About");
  return (
    // ...the rest stays the same
    <section>
      <h1>About Me</h1>
      <p>
        I'm a Computer Engineering student at PCCOER, Pune. I enjoy building
        projects that solve real problems and learning new technologies along the way.
      </p>

      <h3>Skills</h3>
      <div className="tags">
        {skills.map((s) => (
          <span key={s} className="tag">{s}</span>
        ))}
      </div>

      <h3>Education</h3>
      <p>B.E. Computer Engineering, PCCOER, Pune (SPPU)</p>
    </section>
  );
}