import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { uploadFile } from "../../services/upload";
import { optimize } from "../../utils/cloudinary";

const MAX_IMAGES = 4;

const emptyForm = {
  title: "",
  description: "",
  techStack: "",
  githubUrl: "",
  liveUrl: "",
  images: [],
  featured: false,
};

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);

  const load = () => api.get("/projects").then((res) => setProjects(res.data));

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    const room = MAX_IMAGES - form.images.length;
    if (room <= 0) {
      setStatus(`Maximum ${MAX_IMAGES} screenshots per project`);
      return;
    }
    setUploading(true);
    setStatus("Uploading...");
    try {
      const urls = [];
      for (const f of files.slice(0, room)) urls.push(await uploadFile(f));
      setForm((prev) => ({ ...prev, images: [...prev.images, ...urls] }));
      setStatus("Uploaded. Click the save button to store the project.");
    } catch (err) {
      setStatus(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (url) =>
    setForm((prev) => ({ ...prev, images: prev.images.filter((u) => u !== url) }));

  const makeFirst = (url) =>
    setForm((prev) => ({ ...prev, images: [url, ...prev.images.filter((u) => u !== url)] }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    const payload = {
      title: form.title,
      description: form.description,
      githubUrl: form.githubUrl,
      liveUrl: form.liveUrl,
      featured: form.featured,
      techStack: form.techStack.split(",").map((t) => t.trim()).filter(Boolean),
      images: form.images,
      imageUrl: "",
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
      // an old single imageUrl is carried over into the new list
      images: [...new Set([...(p.images || []), p.imageUrl].filter(Boolean))],
      featured: !!p.featured,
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

        <label className="stack">
          Screenshots (up to {MAX_IMAGES}; the first two appear on the site)
          <input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={uploading} onChange={handleFiles} />
        </label>
        {form.images.length > 0 && (
          <div className="thumbs">
            {form.images.map((url, i) => (
              <div className="thumb" key={url}>
                <img src={optimize(url, 300)} alt={`Screenshot ${i + 1}`} />
                <button type="button" className="x" onClick={() => removeImage(url)} aria-label="Remove screenshot">×</button>
                {i > 0 && (
                  <button type="button" className="first" onClick={() => makeFirst(url)}>Make first</button>
                )}
              </div>
            ))}
          </div>
        )}

        <label>
          <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} /> Featured
        </label>
        <button type="submit" disabled={uploading}>{editingId ? "Update" : "Add"} project</button>
        {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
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