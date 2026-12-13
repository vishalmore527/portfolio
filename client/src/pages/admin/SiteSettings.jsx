import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { uploadFile } from "../../services/upload";
import { optimize } from "../../utils/cloudinary";

export default function SiteSettings() {
  const [settings, setSettings] = useState({ photoUrl: "", resumeUrl: "" });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get("/settings").then((r) => setSettings(r.data));
  }, []);

  const handleUpload = (field, label) => async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setStatus(`Uploading ${label}...`);
    try {
      const url = await uploadFile(file);
      const res = await api.put("/settings", { [field]: url });
      setSettings(res.data);
      setStatus(`${label} updated`);
    } catch (err) {
      setStatus(err.response?.data?.message || "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async (field, label) => {
    if (!window.confirm(`Remove ${label}?`)) return;
    const res = await api.put("/settings", { [field]: "" });
    setSettings(res.data);
    setStatus(`${label} removed`);
  };

  return (
    <div>
      <p><Link to="/admin">← Back to dashboard</Link></p>
      <h1>Site Settings</h1>
      {status && <p>{status}</p>}

      <div className="card">
        <h3>Hero photo</h3>
        {settings.photoUrl ? (
          <div className="thumbs" style={{ margin: ".75rem 0" }}>
            <div className="thumb" style={{ width: 160, height: 200 }}>
              <img src={optimize(settings.photoUrl, 400)} alt="Hero" />
            </div>
          </div>
        ) : (
          <p className="hint">No photo yet. The monogram is shown instead.</p>
        )}
        <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={handleUpload("photoUrl", "Photo")} />
        <p className="hint">JPG, PNG or WebP, up to 8 MB. A portrait works best.</p>
        {settings.photoUrl && (
          <button className="btn btn-outline" onClick={() => handleRemove("photoUrl", "photo")}>Remove photo</button>
        )}
      </div>

      <div className="card">
        <h3>Resume (PDF)</h3>
        {settings.resumeUrl ? (
          <p><a href={settings.resumeUrl} target="_blank" rel="noreferrer">View current resume</a></p>
        ) : (
          <p className="hint">No resume yet. The Resume button is hidden until you upload one.</p>
        )}
        <input type="file" accept="application/pdf" disabled={busy} onChange={handleUpload("resumeUrl", "Resume")} />
        <p className="hint">PDF up to 8 MB. Don't include your home address or phone number, since the file is public.</p>
        {settings.resumeUrl && (
          <button className="btn btn-outline" onClick={() => handleRemove("resumeUrl", "resume")}>Remove resume</button>
        )}
      </div>
    </div>
  );
}