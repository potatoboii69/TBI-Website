import MapComponent from "./mapComponent";

export default function Footer() {
return (
<footer className="backgroundblue text-secondary py-4 border-orange-top" id="footer">
<div className="container">
<div className="row row-cols-1 row-cols-md-3 g-4 text-start text-md-start">

{/* Contact Form Section */}
<div className="col">
<div className="px-4 ">
<div className="row justify-content-center">
<div className="col-md-8">
<form>
{/* Name Field */}
<div className="mb-3">
<label htmlFor="name" className="form-label fw-bold">Name</label>
<input type="text" className="form-control" id="name" placeholder="Enter your name" required />
</div>

{/* Email Field */}
<div className="mb-3">
<label htmlFor="email" className="form-label fw-bold">Email</label>
<input type="email" className="form-control" id="email" placeholder="Enter your email" required />
</div>

{/* Message Field */}
<div className="mb-3">
<label htmlFor="message" className="form-label fw-bold">Message</label>
<textarea className="form-control" id="message" rows="1" placeholder="Enter your message" required></textarea>
</div>

{/* Submit Button */}
<div className="text-center">
<button type="submit" className="backgroundorange backgroundblue-hover border-0 p-2 w-100">Send Message</button>
</div>
</form>
</div>
</div>
</div>
</div>

{/* Contact Details */}
<div className="col">
<h5>Contact Us</h5>
<p className="small mb-1"><strong>Email:</strong> info@tbinfrastructure.com</p>
<p className="small mb-1"><strong>Phone:</strong> +234-8036818511; +234 8052711591</p>
<p className="small"><strong>Location:</strong> Lux Mundi Estate Plot 3727 Lugbe, Off Airport Road, Abuja.</p>
</div>

{/* Map Component */}
<div className="col">
<MapComponent />
</div>
</div>

{/* Footer Text */}
<div className="text-center text-white mt-4">
&copy; 2025 Triune Built Infrastructure. All Rights Reserved.
</div>
</div>
</footer>
);
}
