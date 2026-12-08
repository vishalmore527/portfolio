import { Link } from "react-router-dom";

export default function Home() {
  return (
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
      </div>
    </section>
  );
}