import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import './App.css';
import { Routes, Route } from "react-router-dom";
import NavScrollExample from "./component/Navbar";
import AboutMe from "./component/about"; 
import WebDeveloper from "./component/Webdoveloper";
import DataAnalyst from "./component/DataAnalyst";
import Home from "./component/Home";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

function App() {
  return (
    <>
      <NavScrollExample />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/services/web" element={<WebDeveloper/>} />
          <Route path="/services/data" element={<DataAnalyst/>} />
           <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer/>
      </div>
    
    </>
  );
}

export default App;