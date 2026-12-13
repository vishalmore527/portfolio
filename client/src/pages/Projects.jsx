import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import ProjectRow from "../components/ProjectRow";
import usePageTitle from "../hooks/usePageTitle";

export default function Projects() {
  usePageTitle("Projects");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    api.get("/projects")
      .then((res) => setProjects(res.data))
      .catch(() => setError("Could not load projects. The server may be waking up, try again in a moment."))
      .finally(() => setLoading(false));
  }, []);

  const techs = useMemo(
    () => ["All", ...new Set(projects.flatMap((p) => p.techStack || []))],
    [projects]
  );

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => (p.techStack || []).includes(filter));

  if (loading) return <p>Loading projects... (the server may take up to a minute to wake)</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <h1>Projects</h1>
      {techs.length > 1 && (
        <div className="filters">
          {techs.map((t) => (
            <button
              key={t}
              className={t === filter ? "filter active" : "filter"}
              onClick={() => setFilter(t)}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      {visible.length === 0 && <p>No projects yet.</p>}
      <div className="project-rows">
        {visible.map((p, i) => (
          <ProjectRow key={p._id} project={p} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}