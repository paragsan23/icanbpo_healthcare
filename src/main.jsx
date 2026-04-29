import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App page="home" />} />
        <Route path="/services" element={<App page="services" />} />
        <Route path="/services/healthcare-payer" element={<App page="payer" />} />
        <Route path="/services/provider-services" element={<App page="provider" />} />
        <Route path="/services/rcm" element={<App page="rcm" />} />
        <Route path="/services/customer-support" element={<App page="support" />} />
        <Route path="/industries" element={<App page="industries" />} />
        <Route path="/industries/healthcare" element={<App page="industryHealthcare" />} />
        <Route path="/industries/insurance" element={<App page="industryInsurance" />} />
        <Route path="/industries/billing-companies" element={<App page="industryBilling" />} />
        <Route path="/about" element={<App page="about" />} />
        <Route path="/case-studies" element={<App page="caseStudies" />} />
        <Route path="/careers" element={<App page="careers" />} />
        <Route path="/contact" element={<App page="contact" />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
