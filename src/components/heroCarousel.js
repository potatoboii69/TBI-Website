import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

const images = [
  { src: "/images/con2.jpg", alt: "Construction 1" },
  { src: "/images/construction-silhouette.jpg", alt: "Construction 2" },
  { src: "/images/whp.jpg", alt: "Construction 3" },
];

export default function HeroCarousel () {
  return (
    <div className="position-relative w-100 vh-100">
      {/* Swiper Carousel */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        className="w-100 h-100"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <img
              src={image.src}
              alt={image.alt}
              className="w-100 vh-100"
              style={{ objectFit: "cover", filter: "brightness(40%)" }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Fixed Caption with Z-Index */}
      <div
        className="position-absolute top-50 start-50 translate-middle text-center w-100 fs-5"
        style={{
          color: "white",
          zIndex: 10, // Ensures it's above images
          textShadow: "2px 2px 8px rgba(0, 0, 0, 0.7)", // Improves readability
          padding: "20px",
        }}
      >
        <h1 className="fw-bold display-5">Triune Built Infrastructure</h1>
        <h2>World Class Innovation in <strong className="orange">Infrastructure Engineering</strong></h2>
        <div className="d-flex justify-content-center mt-4 gap-3" style={{ filter: 'brightness(80%)' }}>
        <Link className="nav-link" to={"/Services"}>
          <button id="button" className="p-3 backgroundorange backgroundblue-hover text-white border-0">
            Our Services
          </button>
        </Link>
        <Link className="nav-link" to={"/Services"}>
          <button id="button" className="p-3 backgroundblue backgroundorange-hover text-white border-0">
            Contact Us
          </button>
        </Link>
      </div>
      
      </div> 
    </div>
  );
};

