import { 
faHelmetSafety, faBookAtlas, faHammer, faPenRuler, 
faPaintRoller, faProjectDiagram, faCoins, 
faLandmark, faHandHolding 
} from "@fortawesome/free-solid-svg-icons";

import Footer from "../components/footer";
import "./styles.css"; // Make sure this is linked
import { Link } from "react-router-dom";

export const services = [
  {
    id: "engineering-services",
    heading: "Engineering Services",
    icon: faHelmetSafety,
    paragraph: "We offer quality services in the areas of Engineering Services that covers Building Structures, Civil Construction, Integrated Boreholes System, Drainage Works, Piling and Road Construction, Dredging and Marine Survey, Sales & Repairs of Automobiles, and Facility Maintenance.",
    extraParagraph: "Our team of experienced engineers utilizes modern technologies to ensure precision and durability in all projects. We specialize in sustainable engineering solutions that minimize environmental impact. Our expertise extends to infrastructure rehabilitation, ensuring aging structures meet modern safety standards. We offer tailored solutions for both private and public sector clients, ensuring compliance with industry regulations. Our commitment to innovation drives us to incorporate the latest advancements in construction technology. Safety is our top priority, and we implement rigorous quality control measures at every stage. We work closely with clients to develop customized engineering strategies that align with their goals.",
    image: "/images/engineering-pic.jpg",
    path: "/services/engineering-services"
  },
  {
    id: "gis",
    heading: "Geographic Information Services (GIS)",
    icon: faBookAtlas,
    paragraph: "We cover GIS activities of high technology and GIS applications development in particular (desktop/intranet/internet), database development, digital data, digital processing of satellite images, as well as electronic equipment (hardware) and fieldwork instruments purchase, support, education, and consulting services.",
    extraParagraph: "Our GIS services provide critical insights for urban planning and environmental management. We develop custom GIS applications tailored to client needs. Our team specializes in spatial analysis to enhance decision-making processes. We integrate GIS with existing IT infrastructure for seamless data accessibility. Advanced remote sensing techniques allow for accurate land-use mapping. Our GIS consulting services help businesses optimize location-based strategies. We offer training programs to ensure clients can maximize their GIS investment.",
    image: "/images/gis.jpg",
    path: "/services/gis"
  },
  {
    id: "construction-infrastructure",
    heading: "Construction and Infrastructural Projects",
    icon: faHammer,
    paragraph: "We offer general contracting, construction management, design-build, and pre-construction planning services for projects of all sizes, from a single office fit-up to treatment plants.",
    extraParagraph: "We specialize in sustainable and cost-effective construction solutions. Our projects include commercial, industrial, and residential infrastructure. We ensure strict adherence to building codes and safety regulations. Our construction management services streamline project execution from start to finish. We leverage modern construction technology to improve efficiency and quality. Our team collaborates with architects and engineers to deliver innovative solutions. We offer post-construction maintenance to ensure long-term structural integrity.",
    image: "/images/construction.jpg",
    path: "/services/construction-infrastructure"
  },
  {
    id: "architecture-real-estate",
    heading: "Architecture and Real Estate",
    icon: faPenRuler,
    paragraph: "We provide simple and agile architectural solutions to our clients. TBI Limited provides comprehensive design & consulting services for Developers, Property Owners, General Contractors, and Trade Contractors.",
    extraParagraph: "We create innovative architectural designs that blend functionality and aesthetics. Our real estate consultancy services help clients maximize property investments. We provide 3D modeling and virtual walkthroughs to enhance project visualization. Our sustainable design approach ensures energy efficiency and environmental responsibility. We work closely with developers to optimize space utilization. Our expertise spans residential, commercial, and industrial architecture. We offer feasibility studies and zoning analysis for property development.",
    image: "/images/architecture.jpg",
    path: "/services/architecture-real-estate"
  },
  {
    id: "interior-decoration",
    heading: "Interior Decoration",
    icon: faPaintRoller,
    paragraph: "TBI Limited is committed to enhancing the interior of a building to achieve a healthier and more aesthetically pleasing environment for the people using the space. We have expert interior designers who plan, research, coordinate, and manage decoration projects.",
    extraParagraph: "We offer customized interior design solutions tailored to individual preferences. Our designers specialize in both contemporary and classic styles. We use high-quality materials to ensure durability and elegance. Our interior solutions enhance space efficiency and comfort. We provide lighting design consultations to create the perfect ambiance. Our team collaborates with clients to bring their vision to life. We incorporate eco-friendly design principles for sustainable interiors.",
    image: "/images/gis.jpg",
    path: "/services/interior-decoration"
  },
  {
    id: "project-management",
    heading: "Project Management",
    icon: faProjectDiagram,
    paragraph: "With its comprehensive knowledge of the environment and culture of Africa and Nigeria, TBI Limited assists its clients effectively and efficiently through Initiating, Planning, Executing, Monitoring, and Evaluating Projects.",
    extraParagraph: "We implement industry-leading methodologies for effective project execution. Our risk management strategies ensure smooth project delivery. We use advanced project tracking tools to monitor progress in real time. Our team coordinates with stakeholders to align project goals. We specialize in cost control and resource optimization. Our agile approach allows for flexibility and adaptability. We provide post-project analysis to ensure continuous improvement.",
    image: "/images/project-management.jpg",
    path: "/services/project-management"
  },
  {
    id: "cost-consultation",
    heading: "Cost Consultation",
    icon: faCoins,
    paragraph: "TBI Limited ensures that all construction costs—including fees, equipment costs, furniture, moving staff costs, and contracts outside of the main works—are handled with complete integrity and discipline.",
    extraParagraph: "We provide accurate cost estimation to prevent budget overruns. Our financial planning services optimize resource allocation. We analyze market trends to provide competitive pricing insights. Our cost consultancy minimizes risks associated with financial mismanagement. We ensure compliance with industry pricing standards. Our team provides detailed financial reports for transparency. We assist in securing cost-effective procurement options.",
    image: "/images/cost-consultation.jpg",
    path: "/services/cost-consultation"
  },
  {
    id: "land-surveying",
    heading: "Land/Quantity Surveying",
    icon: faLandmark,
    paragraph: "We offer comprehensive survey and mapping services. Our fully qualified staff provide land surveying and Quantity Surveying services, tailoring solutions to suit client needs while ensuring quality and professional management.",
    extraParagraph: "We utilize advanced surveying technologies for precision and accuracy. Our team specializes in boundary and topographical surveys. We provide detailed land analysis reports for informed decision-making. Our expertise includes geodetic, hydrographic, and cadastral surveying. We ensure compliance with legal and regulatory requirements. Our surveying solutions aid in efficient land development planning. We offer GIS integration for enhanced spatial data analysis.",
    image: "/images/gis.jpg", 
    path: "/services/land-surveying"
  },
  {
    id: "general-supply",
    heading: "General Supply",
    icon: faHandHolding,
    paragraph: "TBI Limited is staffed by highly competent and motivated individuals dedicated to ensuring that each and every customer receives the best in quality service.",
    extraParagraph: "We source high-quality products from reputable suppliers. Our supply chain management ensures timely delivery and cost efficiency. We provide tailored procurement solutions for businesses. Our inventory management services optimize stock control. We specialize in bulk supply for large-scale projects. Our team negotiates competitive pricing to ensure value for clients. We ensure strict quality assurance in every product supplied.",
    image: "/images/gis.jpg",
    path: "/services/general-supply"
  }
];


export default function ServicePage() {


return (
<>

<div className="container-fluid  backgroundblue p-5 d-flex flex-column justify-content-start text-center">
        <h1 className="mt-5 orange fw-bold">Our Services</h1>
        <span className="text-white mb-5 d-flex justify-content-center gap-2">
          <Link className="nav-link" to={'/'}>Home</Link>
        <span>
          <p>/</p>
        </span>
        <Link className="nav-link" to={'/services'}>Services</Link>
        </span>
       </div>


{/* First Section - White */}
<div className="container-fluid mb-2 p-2 position-relative">

<div className="position-relative text-start mx-5 mt-5">
<p className="mt-2 fs-5">
The company serves its customers at every project phase—from strategy formulation through design, project management, implementation, support, and upgrades. We are committed to best practices and professional integrity to ensure we deliver quality infrastructural services in the following areas:
</p>
</div>
</div>

{/* Services Section */}
<div className="container">
{services.map((service, index) => (
<div key={index} className={`row align-items-center p-5 mb-5 rounded hover-orange ${index % 2 === 0 ? '' : 'flex-row-reverse'}`}>
  <div className="col-12 col-md-6 text-center text-md-start p-4">
    <h3 className="fw-bold">{service.heading}</h3>
    <p className="text-muted">{service.paragraph}</p>
  </div>
  <div className="col-12 col-md-6 text-center">
    {service.image && (
      <img src={service.image} alt={service.heading} className="img-fluid rounded shadow" />
    )}
  </div>
</div>
))}
</div>

<Footer />
</>
);
}
