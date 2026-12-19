import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { uploadFile } from "../../services/upload";
import { isPdf, thumbUrl } from "../../utils/cloudinary";
import { formatMonth } from "../../utils/format";

const emptyForm = { title: "", issuer: "", issueDate: "", credentialUrl: "", fileUrl: "" };

export default function ManageCertificates() {
  const [certs, setCerts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);

  const load = () => api.get("/certificates").then((res) => setCerts(res.data));

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    setStatus("Uploading...");
    try {
      const url = await uploadFile(file);
      setForm((prev) => ({ ...prev, fileUrl: url }));
      setStatus("Uploaded. Click the save button to store the certificate.");
    } catch (err) {
      setStatus(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    try {
      if (editingId) {
        await api.put(`/certificates/${editingId}`, form);
        setStatus("Certificate updated");
      } else {
        await api.post("/certificates", form);
        setStatus("Certificate added");
      }
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      setStatus(err.response?.data?.message || "Something went wrong");
    }
  };

  const startEdit = (c) => {
    setEditingId(c._id);
    setForm({
      title: c.title || "",
      issuer: c.issuer || "",
      issueDate: c.issueDate || "",
      credentialUrl: c.credentialUrl || "",
      fileUrl: c.fileUrl || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this certificate?")) return;
    await api.delete(`/certificates/${id}`);
    load();
  };

  return (
    <div>
      <p><Link to="/admin">← Back to dashboard</Link></p>
      <h1>{editingId ? "Edit Certificate" : "Add Certificate"}</h1>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Certificate title" value={form.title} onChange={handleChange} required />
        <input name="issuer" placeholder="Issued by (e.g. Coursera, Google, NPTEL)" value={form.issuer} onChange={handleChange} />
        <label className="stack">
          Issue date
          <input type="month" name="issueDate" value={form.issueDate} onChange={handleChange} />
        </label>
        <input name="credentialUrl" placeholder="Verification link (optional, https://...)" value={form.credentialUrl} onChange={handleChange} />

        <label className="stack">
          Certificate file (JPG, PNG, WebP or PDF)
          <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" disabled={uploading} onChange={handleFile} />
        </label>
        {form.fileUrl && (
          <div className="thumbs">
            <div className="thumb" style={{ width: 160, height: 110 }}>
              {isPdf(form.fileUrl) ? (
                <div className="cert-fallback">PDF</div>
              ) : (
                <img src={thumbUrl(form.fileUrl, 300)} alt="Certificate preview" />
              )}
              <button type="button" className="x" aria-label="Remove file" onClick={() => setForm({ ...form, fileUrl: "" })}>×</button>
            </div>
          </div>
        )}

        <button type="submit" disabled={uploading}>{editingId ? "Update" : "Add"} certificate</button>
        {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
      </form>
      {status && <p>{status}</p>}

      <h2 style={{ marginTop: "2rem" }}>Existing certificates</h2>
      {certs.length === 0 && <p>No certificates yet.</p>}
      {certs.map((c) => (
        <div key={c._id} className="card">
          <h3>{c.title}</h3>
          <small>{[c.issuer, formatMonth(c.issueDate)].filter(Boolean).join(" · ")}</small>
          <div className="buttons">
            <button className="btn" onClick={() => startEdit(c)}>Edit</button>
            <button className="btn btn-outline" onClick={() => handleDelete(c._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}