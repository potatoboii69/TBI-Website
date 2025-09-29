import { useParams } from "react-router-dom";
import { services } from "./ServicePage";
import { Link } from "react-router-dom";

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    return <h2 className="text-center mt-5">Service Not Found</h2>;
  }

  return (
    <div className="container my-5 backgroundblue p-5  rounded shadow-lg">
      <div className="row align-items-center backgroundblue">
        {/* Service Text Content */}
        <div className="col-12 col-md-6 ">
          <h1 className="fw-bold orange shadow-sm">{service.heading}</h1>
          <p className=" fw-bold fs-5 text-white">{service.paragraph}</p>
        </div>

        {/* Service Image (Right Side) */}
        <div className="col-12 col-md-6 text-center ">
          <img
            src={service.image}
            alt={service.heading}
            className="img-fluid rounded shadow-lg"
            style={{ objectFit: "cover", maxHeight: "400px", width: "100%" }}
          />
        </div>
      </div>

      {/* Extra Information */}
      <div className="mt-4">
        <p className="fs-5 text-white">{service.extraParagraph}</p>

        {/* Styled Button */}
        <Link to="/services" className="btn backgroundorange backgroundblue-hover p-3 fs-5 mt-3">
          More Services
        </Link>
      </div>
    </div>
  );
}
