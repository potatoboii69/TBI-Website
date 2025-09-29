import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHelmetSafety,
  faBookAtlas,
  faHammer,
  faPenRuler,
  faHouseChimney,
  faPaintRoller,
  faProjectDiagram,
  faCoins,
  faLandmark,
  faHandHolding,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const servicesData = [
  { heading: "Engineering Services", icon: faHelmetSafety },
  { heading: "Geographic Information System", icon: faBookAtlas },
  { heading: "Construction & Infrastructure", icon: faHammer },
  { heading: "Architecture", icon: faPenRuler },
  { heading: "Real Estate", icon: faHouseChimney },
  { heading: "Interior Decoration", icon: faPaintRoller },
  { heading: "Project Management", icon: faProjectDiagram },
  { heading: "Cost Consultation", icon: faCoins },
  { heading: "Land/Quantity Surveying", icon: faLandmark },
  { heading: "General Supply", icon: faHandHolding },
];

const ServiceCard = ({ heading, icon }) => {
  return (
    <div className="card shadow-lg border-0 text-center d-flex flex-column align-items-center justify-content-center p-4 backgroundblue-hover"
    style={{
        width: "100%",   // Full width for responsiveness
        maxWidth: "320px", // Ensures max size
        height: "200px",  // Set equal height
      }}>
      <FontAwesomeIcon icon={icon} size="3x" className="orange mb-3" />
      <h5 className="fw-bold">{heading}</h5>
    </div>
  );
};

const CardCarousel = () => {
  return (
    <div className="container-fluid p-2 fs-5">
      <h2 id="services" className="text-start fw-bold mx-5 px-2 my-2">Our Services</h2>
      <div className="py-2 px-4 w-75 mx-4">
      <p>The company serves its customers at every project phase, from strategy formulation through design, project management and implementaion right through to support and upgrades.</p>
      <p>We are commited to best pratices and professional integrity to ensure we deliver quality infrastructural services in the following areas.</p>
      </div>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 6000 }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="w-full max-w-4xl p-5 rounded"
      >
        {servicesData.map((service, index) => (
        <SwiperSlide key={index} style={{ display: "flex", justifyContent: "center" }}>
             <ServiceCard heading={service.heading} icon={service.icon} />
       </SwiperSlide>
       
        ))}
      </Swiper>

      {/* Learn More Button */}
      <div className="d-flex justify-content-center my-5">
        <Link className="nav-link" to={"/Services"}>
          <button id="button" className="p-3 backgroundorange backgroundblue-hover border-0">
            Learn More
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CardCarousel;
