import React from 'react';
import { sofa, office, home, bed } from '../images';
import "../Styles/Services.css";

const Services = () => {
  return (
    <section className="services-section py-5 text-center">
      <h2>OUR SERVICES</h2>
      <p>There are many variations of passages of furnitures...</p>
      <div className="container">
        <div className="row">
          {[
            { img: sofa, title: "FURNITURES", desc: "Transform your living spaces..." },
            { img: office, title: "OFFICE", desc: "Boost productivity with sleek..." },
            { img: home, title: "HOME", desc: "Create a welcoming atmosphere..." },
            { img: bed, title: "Bedroom", desc: "Create a welcoming atmosphere..." }
          ].map((service, index) => (
            <div key={index} className="col-md-3 text-center service-card">
              <div className="service-icon-container">
                <img src={service.img} alt={service.title} className="service-icon" />
              </div>
              <h5>{service.title}</h5>
              <p>{service.desc}</p>
              <button className="btn btn-warning">READ MORE</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;