export function optimize(url, width = 1200) {
  if (typeof url !== "string" || !url.includes("res.cloudinary.com") || !url.includes("/image/upload/")) {
    return url;
  }
  return url.replace("/image/upload/", `/image/upload/f_auto,q_auto,w_${width}/`);
}
export const isPdf = (url) => /\.pdf($|\?)/i.test(url || "");

// Thumbnail for an image, or the first page of a PDF
export function thumbUrl(url, width = 600) {
  if (!url) return "";
  if (isPdf(url) && url.includes("/image/upload/")) {
    return url
      .replace("/image/upload/", `/image/upload/pg_1,q_auto,w_${width}/`)
      .replace(/\.pdf($|\?)/i, ".jpg$1");
  }
  return optimize(url, width);
}