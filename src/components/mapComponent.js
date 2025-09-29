import React, { useEffect } from "react";

export default function MapComponent() {
  useEffect(() => {
    if (window.L) {
      const map = window.L.map("map").setView([8.949145, 7.326201], 17); 

      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      window.L.marker([8.949145, 7.326201])
        .addTo(map)
        .bindPopup("This is our location")
        .openPopup();
    }
  }, []);

  return <div id="map" style={{ height: "400px", width: "100%" }}></div>;
}
