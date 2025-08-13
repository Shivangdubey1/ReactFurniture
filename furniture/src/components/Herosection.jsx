import React from 'react';
import heroImage from "../Images1/GoodKitcheninterior.jpg"; 
import "../Styles/Herosection.css";

const Herosection = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">FURNITURE</h1>
        <p className="hero-text">
          There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form
        </p>
        <div className="hero-buttons">
          <button className="btn btn-contact">CONTACT US</button>
          <button className="btn btn-explore">Explore More</button>
        </div>
      </div>
    </section>
  );
};

export default Herosection;