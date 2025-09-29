import React from "react";
import { Outlet } from "react-router-dom";
import ScrollToTop from "./components/scrollToTop";
import Nav from "./components/nav";
import TopContact from "./components/topContact";
import ScrollToTopButton from "./components/scrollToTopButton";

export default function App() {
  return (
    <>
      <ScrollToTopButton/>
      <TopContact/>
      <ScrollToTop /> {/* Ensures top reset on page change */}
      <Nav /> {/* Navbar stays on all pages */}
      <Outlet /> {/* This renders the current page */}

    </>
  );
}
