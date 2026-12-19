import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ProjectCard from "../components/ProjectCard";
import usePageTitle from "../hooks/usePageTitle";
import ProjectRow from "../components/ProjectRow";
import useSettings from "../hooks/useSettings";
import { optimize } from "../utils/cloudinary";
import CertificateCard from "../components/CertificateCard";

// will come from the admin panel later
const SKILLS = ["React", "Node.js", "Express", "MongoDB", "REST APIs", "Git"];

export default function Home() {
  const { photoUrl, resumeUrl } = useSettings();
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
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    api.get("/certificates")
      .then((res) => setCerts(res.data.slice(0, 3)))
      .catch(() => {});
  }, []);

  return (
    <>
      <section className="hero-grid">
        <div className="hero-card">
          <div className="hero-top">
            <div className="hero-titles">
              <h1>I AM A WEB DEVELOPER</h1>
              <h2>A COMPUTER ENGINEERING STUDENT</h2>
              <h3>&amp; A BUILDER</h3>
            </div>
            <Link to="/contact" className="quote">
              <span className="quote-icon">↗</span>
              <span>LET'S TALK</span>
            </Link>
          </div>

          <p className="hero-text">
            I build full-stack web apps with React, Node.js, Express and MongoDB.
            I like turning ideas into clean, working products and learning something new with every project.
          </p>

          <div className="buttons">
            <Link to="/projects" className="btn">View Projects</Link>
            {resumeUrl && (
              <a href={resumeUrl} className="btn btn-outline" target="_blank" rel="noreferrer">Resume</a>
            )}
          </div>

          <div className="tagline">
            {SKILLS.map((s, i) => (
              <span key={s} className="tagline-item">
                {i > 0 && <span className="dot" />}
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-photo">
          {photoUrl ? (
            <img src={optimize(photoUrl, 900)} alt="Vishal More" />
          ) : (
            <div className="photo-placeholder"><span>VM</span></div>
          )}
        </div>
      </section>

      {featured.length > 0 && (
        <section>
          <h2 className="section-title">Featured Projects</h2>
         <div className="project-rows">
            {featured.map((p, i) => (
              <ProjectRow key={p._id} project={p} reverse={i % 2 === 1} />
            ))}
          </div>
          <p style={{ marginTop: "1rem" }}>
            <Link to="/projects">See all projects →</Link>
          </p>
        </section>
      )}
      {certs.length > 0 && (
        <section>
          <h2 className="section-title">Certificates</h2>
          <div className="cert-grid">
            {certs.map((c) => (
              <CertificateCard key={c._id} cert={c} />
              ))}
          </div>
          <p style={{ marginTop: "1rem" }}>
            <Link to="/certificates">See all certificates →</Link>
          </p>
        </section>
      )}
    </>
  );
}