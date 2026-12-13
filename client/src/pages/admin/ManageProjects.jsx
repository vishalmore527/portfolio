import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const emptyForm = {
  title: "",
  description: "",
  techStack: "",
  githubUrl: "",
  liveUrl: "",
  imageUrl: "",
  featured: false,
  images: "",
};

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState("");

  const load = () =>
    api.get("/projects").then((res) => setProjects(res.data));

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    const payload = {
      ...form,
      techStack: form.techStack.split(",").map((t) => t.trim()).filter(Boolean),
      images: form.images.split(",").map((t) => t.trim()).filter(Boolean),
    };
    try {
      if (editingId) {
        await api.put(`/projects/${editingId}`, payload);
        setStatus("Project updated");
      } else {
        await api.post("/projects", payload);
        setStatus("Project added");
      }
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      setStatus(err.response?.data?.message || "Something went wrong");
    }
  };

  const startEdit = (p) => {
    setEditingId(p._id);
    setForm({
      title: p.title || "",
      description: p.description || "",
      techStack: (p.techStack || []).join(", "),
      githubUrl: p.githubUrl || "",
      liveUrl: p.liveUrl || "",
      imageUrl: p.imageUrl || "",
      featured: !!p.featured,
      images: (p.images || []).join(", "),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    await api.delete(`/projects/${id}`);
    load();
  };

  return (
    <div>
      <p><Link to="/admin">← Back to dashboard</Link></p>
      <h1>{editingId ? "Edit Project" : "Add Project"}</h1>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" rows="4" value={form.description} onChange={handleChange} required />
        <input name="techStack" placeholder="Tech stack (comma separated: React, Node)" value={form.techStack} onChange={handleChange} />
        <input name="githubUrl" placeholder="GitHub URL" value={form.githubUrl} onChange={handleChange} />
        <input name="liveUrl" placeholder="Live URL" value={form.liveUrl} onChange={handleChange} />
        <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleChange} />
        <input name="images" placeholder="Screenshot URLs (comma separated, max 2 shown)" value={form.images} onChange={handleChange} />
        <label>
          <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} /> Featured
        </label>
        <button type="submit">{editingId ? "Update" : "Add"} project</button>
        {editingId && (
          <button type="button" onClick={cancelEdit}>Cancel</button>
        )}
      </form>
      {status && <p>{status}</p>}

      <h2 style={{ marginTop: "2rem" }}>Existing projects</h2>
      {projects.length === 0 && <p>No projects yet.</p>}
      {projects.map((p) => (
        <div key={p._id} className="card">
          <h3>{p.title}</h3>
          <small>{(p.techStack || []).join(" · ")}</small>
          <div className="buttons">
            <button className="btn" onClick={() => startEdit(p)}>Edit</button>
            <button className="btn btn-outline" onClick={() => handleDelete(p._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}