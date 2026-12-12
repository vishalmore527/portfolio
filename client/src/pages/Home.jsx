import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ProjectCard from "../components/ProjectCard";
import usePageTitle from "../hooks/usePageTitle";

export default function Home() {
  usePageTitle("");
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api.get("/projects")
      .then((res) => {
        const list = res.data;
        const picks = list.filter((p) => p.featured);
        setFeatured((picks.length ? picks : list).slice(0, 3));
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Hi, I'm</p>
        <h1>Vishal</h1>
        <h2>Computer Engineering student & web developer</h2>
        <p className="lead">
          I build full-stack web apps with React, Node.js, Express and MongoDB.
        </p>
        <div className="buttons">
          <Link to="/projects" className="btn">View Projects</Link>
          <Link to="/contact" className="btn btn-outline">Contact Me</Link>
          <a href="/resume.pdf" className="btn btn-outline" download>Resume</a>
        </div>
      </section>

      {featured.length > 0 && (
        <section>
          <h2>Featured Projects</h2>
          <div className="project-grid">
            {featured.map((p) => (
              <ProjectCard key={p._id} project={p} />
            ))}
          </div>
          <p style={{ marginTop: "1rem" }}>
            <Link to="/projects">See all projects →</Link>
          </p>
        </section>
      )}
    </>
  );
}