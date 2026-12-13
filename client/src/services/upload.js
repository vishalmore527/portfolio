import api from "./api";

export async function uploadFile(file) {
  const fd = new FormData();
  fd.append("file", file);
  const res = await api.post("/upload", fd);
  return res.data.url;
}