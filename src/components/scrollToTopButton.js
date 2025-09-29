import { useState, useEffect } from "react";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const smoothScrollToTop = () => {
    const scrollDuration = 600;
    const startPosition = window.scrollY;
    const startTime = performance.now();

    const animateScroll = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / scrollDuration, 1);
      window.scrollTo(0, startPosition * (1 - progress));

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  };

  return (
    <button
      className={`blue backgroundorange backgroundblue-hover position-fixed bottom-0 end-0 m-3 rounded-circle shadow ${
        isVisible ? "d-block" : "d-none"
      }`}
      style={{
        width: "50px",
        height: "50px",
        fontSize: "30px",
        border: "none",
        transition: "opacity 0.3s ease-in-out",
      }}
      onClick={smoothScrollToTop}
    >
      ↑
    </button>
  );
};

export default ScrollToTopButton;
