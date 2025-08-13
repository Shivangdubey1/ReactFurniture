import React from 'react';
import { modernHome, modernOffice, modernKitchen } from '../images';
import "../Styles/Projects.css";

const Projects = () => {
  return (
    <section className="projects-section py-5">
      <div className="container">
        <div className="section-header text-center mb-5">
          <h2>OUR PROJECTS</h2>
          <p>From home interiors to commercial spaces...</p>
        </div>
        <div className="row g-4"> {}
          {[
            { img: modernHome, alt: "Project 1" },
            { img: modernOffice, alt: "Project 2" },
            { img: modernKitchen, alt: "Project 3" }
          ].map((project, index) => (
            <div key={index} className="col-md-4">
              <div className="project-card">
                <img src={project.img} alt={project.alt} className="project-img" />
                <div className="overlay"><span>VIEW MORE</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;