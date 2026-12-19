import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Logged in as {user.email}</p>
      <div className="buttons" style={{ margin: "1.5rem 0" }}>
        <Link to="/admin/projects" className="btn">Manage Projects</Link>
        <Link to="/admin/messages" className="btn btn-outline">Messages</Link>
        <Link to="/admin/settings" className="btn btn-outline">Site Settings</Link>
        <Link to="/admin/certificates" className="btn btn-outline">Certificates</Link>
        <button className="btn btn-outline" onClick={logout}>Log out</button>
      </div>
    </div>
  );
}