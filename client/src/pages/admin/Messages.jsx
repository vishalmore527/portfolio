import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");

  const load = () =>
    api.get("/contact")
      .then((res) => setMessages(res.data))
      .catch(() => setError("Could not load messages"));

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id) => {
    await api.patch(`/contact/${id}`);
    load();
  };

  return (
    <div>
      <p><Link to="/admin">← Back to dashboard</Link></p>
      <h1>Messages</h1>
      {error && <p>{error}</p>}
      {messages.length === 0 && !error && <p>No messages yet.</p>}
      {messages.map((m) => (
        <div key={m._id} className="card">
          <h3>
            {m.subject || "(no subject)"} {!m.read && <span className="tag">New</span>}
          </h3>
          <small>
            From {m.name} ({m.email}) on {new Date(m.createdAt).toLocaleString()}
          </small>
          <p>{m.body}</p>
          <div className="buttons">
            <a className="btn btn-outline" href={`mailto:${m.email}`}>Reply</a>
            {!m.read && (
              <button className="btn" onClick={() => markRead(m._id)}>Mark as read</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}