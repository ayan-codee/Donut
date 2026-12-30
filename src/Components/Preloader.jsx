
import { useEffect, useState } from "react";

const Preloader = () => {
  const [loading, setLoading] = useState(true);
 
useEffect(() => {
  let pageLoaded = document.readyState === "complete";

  const handleLoad = () => {
    pageLoaded = true;

    setTimeout(() => {
      setLoading(false);
    }, 3000);
  };

  if (pageLoaded) {
    setTimeout(() => setLoading(false), 3000);
  } else {
    window.addEventListener("load", handleLoad);
  }

  return () => {
    window.removeEventListener("load", handleLoad);
  };
}, []);


  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-pink-100 transition-transform duration-1000 ease-in-out ${
        loading ? "translate-y-0" : "-translate-y-full"
      }`}
    >
        <h1 className="italic text-[10vw] text-pink-400 flex uppercase">D
      <img
        src="images/donut1.png"
        alt="Loading"
        className="w-60 h-60 object-contain animate-spin"
      />nut
        </h1>
    </div>
  );
};

export default Preloader;
