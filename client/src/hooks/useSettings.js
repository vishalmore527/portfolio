import { useEffect, useState } from "react";
import api from "../services/api";

export default function useSettings() {
  const [settings, setSettings] = useState({ photoUrl: "", resumeUrl: "" });
  useEffect(() => {
    api.get("/settings").then((r) => setSettings(r.data)).catch(() => {});
  }, []);
  return settings;
}