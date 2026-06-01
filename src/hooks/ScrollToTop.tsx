import { useEffect } from "react";
import { Location, useLocation } from "react-router-dom";

export default function ScrollToTop(): any {
  const { pathname }: Location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
    // console.log(pathname, titles);
    // document.title = titles[pathname] ?? 'SA Beauty';
  }, [pathname]);

  return null;
}
