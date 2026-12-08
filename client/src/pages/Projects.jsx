import { useEffect, useState } from "react";
import api from "../services/api";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/projects")
      .then((res) => setProjects(res.data))
      .catch(() => setError("Could not load projects"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="grid">
      {projects.map((p) => (
        <div key={p._id} className="card">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <small>{p.techStack.join(" · ")}</small>
          {p.githubUrl && <a href={p.githubUrl}>GitHub</a>}
        </div>
      ))}
    </div>
  );
}