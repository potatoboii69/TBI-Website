import Footer from "../components/footer";
import CardCarousel from "../components/cardCarousel";
import HeroCarousel from "../components/heroCarousel";
import "./styles.css";
import { Link } from "react-router-dom";

export default function Home() {

const projectImages = [
'/images/projects/tbi-project1.jpg',
'/images/projects/tbi-project2.jpg',
'/images/projects/tbi-project3.jpg',
'/images/projects/tbi-project4.jpg',
'/images/projects/tbi-project5.jpg',
'/images/projects/tbi-project6.jpg',
'/images/projects/tbi-project7.jpg',
'/images/projects/tbi-project13.jpg',
'/images/projects/tbi-project14.jpg',
'/images/projects/tbi-project15.jpg',
'/images/projects/tbi-project16.jpg',
'/images/projects/tbi-project17.jpg',
]

return (
<>
<HeroCarousel />
{/* About Section */}
<div className="container-fluid w-100 my-5 d-flex flex-column py-3">
<div className="d-flex flex-column justify-content-center text-start mx-5">
<h2 className="fw-bold ">TRIUNE BUILT INFRASTRUCTURE</h2>
</div>

<div className="d-flex flex-column flex-lg-row w-100 px-5 gap-4">
<p id="Tbi-hero" className="text-start w-100 w-lg-50 p-2 fs-5">
<strong>TBI Limited</strong> is an indigenous company, leading in world-class infrastructural
development & environmental management through sustainable growth. It is a construction company
focused on growth, backed by distinguished Nigerians and technically experienced partners for the
effective execution of various works and services. We maintain a flexible structure that includes
highly qualified experts in <strong>Engineering, Real Estate, Quantity Surveying, Land Surveying </strong> 
and <strong>Geographic Information System (GIS).</strong>
<div className="my-3">
<Link className="nav-link" to={"/Services"}>
<button id="button" className="p-3 backgroundorange backgroundblue-hover border-0">
More About Us
</button>
</Link>
</div>
</p>

<div id="img-div" className="w-100 w-lg-50">
<img className="img-fluid w-100 shadow-sm" src="/images/warehouse.jpg" alt="Warehouse" />
</div>
</div>
</div>
<CardCarousel />
<div className="m-0">
    <div className="position-relative">``
    <img className=" w-100" src="/images/blue-banner.jpg" alt="orange-banner" style={{ objectFit: 'cover',height: '300px', filter: 'brightness(45%)' }}></img>
    <div className="position-absolute d-flex align-items-center justify-content-evenly fs-6 top-50 start-50 translate-middle text-start w-100"
        style={{
          color: "white",
          zIndex: 1, // Ensures it's above images
          textShadow: "2px 2px 8px rgba(0, 0, 0, 0.7)", // Improves readability
          padding: "20px",
        }}>
        <h4>We provide experienced and high level construction solutions for you</h4>
        <button className="backgroundorange blue backgroundblue-hover fs-6 p-3 border-0">See Our Services</button>
    </div>
    </div>
</div>
<div className="container-fluid p-3 bg-offwhite py-5">
<div className="text-start px-4 mx-4">
<h2 className="fw-bold mb-5">Our Projects</h2>
</div>
<div className="d-flex justify-content-center mx-5 p-2">
<div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
{projectImages.map((src, index) => (
<div className="col" key={index}>
<img src={src} className="img-fluid" alt={index}
style={{ height: '400px', objectFit: 'cover' }} />
</div>
))}
</div>
</div>
</div>
<Footer />
</>
);
}
