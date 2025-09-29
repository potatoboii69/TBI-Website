import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";
import { services } from "../pages/ServicePage";

export default function Nav() {
  useEffect(() => {
    const navbar = document.getElementById("navbarNav");
    const toggler = document.querySelector(".navbar-toggler");

    if (toggler) {
      toggler.addEventListener("click", () => {
        if (navbar.classList.contains("show")) {
          navbar.classList.add("hiding");
          setTimeout(() => {
            navbar.classList.remove("show", "hiding");
          }, 400);
        }
      });
    }

    return () => {
      if (toggler) toggler.removeEventListener("click", () => {}); // Cleanup
    };
  }, []);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg backgroundblue sticky-top shadow-ambient" id="nav">
      <div className="container-fluid mx-5">
        <Link className="navbar-brand text-white" style={{height: '55px',width: '90px'}} to="/">
          <img id="logo" className="w-100 h-100 rounded" style={{objectFit: 'cover'}} src="/images/tbi-logo2.png.jpg" alt="Logo" width="100" />
        </Link>
        <h6 className="text-white fw-bold">TRIUNE BUILT<span className="d-block"> INFRASRUCTURE</span></h6>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
          aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav ms-auto d-flex gap-4 p-2 navigation">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/about">About</Link>
            
            <div className="position-relative"
              onMouseEnter={() => setIsOpen(true)}
              onMouseLeave={() => setIsOpen(false)}>
  <Link className="nav-link px-3 py-2" to="/services">
    Services <span className={`mx-2 caret-icon ${isOpen ? "rotate" : ""}`}>▼</span>
  </Link>

  {isOpen && (
    <div className="dropdown-menu show fade-in position-absolute start-50 translate-middle-x rounded shadow-sm p-2 backgroundblue w-auto border border-black overflow-auto" style={{ maxHeight: "200px" }}>
      {services.map((service, index) => (
        <Link
          key={index}
          className="dropdown-item py-2 rounded small backgroundorange-hover"
          to={`/services/${service.id}`}
        >
          {service.heading}
        </Link>
      ))}
    </div>
  )}
</div>

            <a className="nav-link" href="#footer">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
