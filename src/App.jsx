import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from './component/Header'
import Footer from "./component/Footer";
import ScrollToTop from "./component/ScrollToTop";
import Home from "./pages/Home";
import Services from "./pages/Services";  

import Contact from "./pages/Contact";  
import About from "./pages/About"; 
import Product from "./pages/Product"; 




export default function App() {  
  return (  
    <Router>

      <div>

        <ScrollToTop />

        <Header />
        <div style={{ marginTop: '80px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/product" element={<Product />} />




          </Routes>
        </div>
        <Footer />


      </div>

    </Router>
  );
}
