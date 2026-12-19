import { useEffect, useState } from "react";
import api from "../services/api";
import CertificateCard from "../components/CertificateCard";
import usePageTitle from "../hooks/usePageTitle";

export default function Certificates() {
  usePageTitle("Certificates");
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/certificates")
      .then((res) => setCerts(res.data))
      .catch(() => setError("Could not load certificates. The server may be waking up, try again in a moment."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading certificates...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <h1>Certificates</h1>
      {certs.length === 0 && <p>No certificates yet.</p>}
      <div className="cert-grid">
        {certs.map((c) => (
          <CertificateCard key={c._id} cert={c} />
        ))}
      </div>
    </section>
  );
}