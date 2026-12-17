import { useEffect } from "react";
import { useLocation } from "react-router";

function Scroller() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname, hash]);

  return null;
}

export default Scroller;
