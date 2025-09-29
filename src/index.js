import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ServicePage from "./pages/ServicePage";
import ServiceDetailPage from "./pages/ServiceDetailPage"; // New detail page


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App handles navigation
    children: [
      { index: true, element: <Home /> }, // Default page ("/")
      { path: "about", element: <AboutPage /> },
      { path: "services", element: <ServicePage /> },
      { path: "services/:serviceId", element: <ServiceDetailPage /> }
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);

reportWebVitals();
