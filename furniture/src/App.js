import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Navbar from "./components/Navbar";
import Herosection from "./components/Herosection";
import Services from "./components/Services";
import Furniture from "./components/Furniture";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import { images } from './images';



function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Herosection />
        <Services />
        <Furniture />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}

export default App;