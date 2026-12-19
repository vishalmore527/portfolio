import { useState } from "react";
import { thumbUrl, isPdf } from "../utils/cloudinary";
import { formatMonth } from "../utils/format";

const isHttp = (u) => /^https?:\/\//i.test(u || "");

export default function CertificateCard({ cert }) {
  const { title, issuer, issueDate, credentialUrl, fileUrl } = cert;
  const [thumbFailed, setThumbFailed] = useState(false);
  const meta = [issuer, formatMonth(issueDate)].filter(Boolean).join(" · ");

  return (
    <article className="cert-card">
      <div className="cert-thumb">
        {fileUrl && !thumbFailed ? (
          <img
            src={thumbUrl(fileUrl, 600)}
            alt={`${title} certificate`}
            loading="lazy"
            onError={() => setThumbFailed(true)}
          />
        ) : (
          <div className="cert-fallback">{isPdf(fileUrl) ? "PDF" : "★"}</div>
        )}
      </div>
      <div className="cert-body">
        <h3>{title}</h3>
        {meta && <p className="cert-meta">{meta}</p>}
        <div className="cert-links">
          {isHttp(fileUrl) && (
            <a href={fileUrl} target="_blank" rel="noreferrer">View certificate</a>
          )}
          {isHttp(credentialUrl) && (
            <a href={credentialUrl} target="_blank" rel="noreferrer">Verify</a>
          )}
        </div>
      </div>
    </article>
  );
}