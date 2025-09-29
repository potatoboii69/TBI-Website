import Footer from "../components/footer";
import CoreValuesSection from "../components/valueCards";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <>
      <div className="container-fluid  backgroundblue p-5 d-flex flex-column justify-content-start text-center">
        <h1 className="mt-5 orange fw-bold">Who We Are</h1>
        <span className="text-white mb-5 d-flex justify-content-center gap-2">
          <Link className="nav-link" to={'/'}>Home</Link>
        <span>
          <p>/</p>
        </span>
        <Link className="nav-link" to={'/about'}>About us</Link>
        </span>
       </div>

      <section className="container-fluid w-100 d-flex flex-column flex-lg-row justify-content-evenly bg-white  px-4 py-5">
        <div className="d-inline-block w-100 w-lg-50 px-4">
          <h1 className="fw-bold display-5">TRIUNE BUILT INFRASTRUCTURE LIMITED</h1>
          <div className="py-2 px-2">
            <p className="fs-6">
              We at <strong className="orange">TBI Limited</strong> engage in the planning, designing, and construction of multidisciplinary projects, ranging from feasibility studies to detailed field supervision of complete projects.
            </p>
            <p className="fs-6">
              Our team consists of highly skilled professionals with extensive knowledge of the ongoing market status in Nigeria, its environs, and its emerging market trends. We work around the clock to perform our tasks with honesty, friendliness, flexibility, and patience. Additionally, we are persuasive with clients, confident, self-disciplined, and optimistic—constantly striving for excellence.
            </p>
            <p className="fs-6">
              We provide our clients with outstanding results in every task given. As a team of professionals, we take pride in our work and always ensure that our customers are satisfied with the final outcome.
            </p>
            <p className="fs-6">
              <strong className="orange fw-bold">TBI Limited</strong> is equipped to carry out engineering, geo-information, consulting, and surveying assignments, covering all project phases.
            </p>
          </div>
          <button className="backgroundorange border-0 p-3 fs-6">Contact Us</button>
        </div>
        <div className="w-100 w-lg-50 p-2">
          <img className="img-fluid shadow-sm w-100 h-100" style={{ objectFit: 'cover' }} src="/images/engineer-docs.jpg" alt="construction-3" />
        </div>
      </section>

      <section className='container-fluid d-flex flex-column justify-content-start py-5 bg-white '>
        <div className="px-4">
          <h1 className="fw-bold display-5">Mission and Vision</h1>
          <h2 className="fs-3 orange">Innovation for the future</h2>
          <p className="fs-6 w-75">
            We ensure innovative, quality, timely delivery through continuous technology upgradation, thereby enhancing the value of all our clients.
          </p>
        </div>
      </section>

      <CoreValuesSection />

      <div className="bg-offwhite px-4 py-5">
        <h2 className="fw-bold display-6">Our Objectives</h2>
        <ul className="fs-5 d-flex flex-column gap-4">
          <li>Build lifetime relationships with our customers and stakeholders.</li>
          <li>Provide exceptional customer service and peace of mind in every transaction.</li>
          <li>Ensure effective transfer of know-how and technology.</li>
          <li>Deliver unparalleled services to local and multinational clients with professional results at all times.</li>
        </ul>
      </div>

      <div className="container-fluid  px-4 py-5">
        <h2 className="fw-bold display-6">Safety</h2>
        <p className="fs-5">At TBI, we have developed a culture that promotes a hazard-free environment and provides the safest workplace.</p>
        <p className="fs-5">Our mantra is:</p>
        <blockquote className="blockquote text-start p-3">
          <p className="bg-offwhite p-3 rounded fst-italic fs-4">
            "Every worker goes home from each of our jobs, every day in a safe condition."
          </p>
        </blockquote>
      </div>

      <Footer />
    </>
  );
}
