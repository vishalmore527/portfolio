import { useEffect } from "react";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Vishal` : "Vishal | Developer Portfolio";
  }, [title]);
}