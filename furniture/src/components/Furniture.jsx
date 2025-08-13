import React from 'react';

import kitchen from "../Images1/kitchen.jpg";  // Updated path
import sink from "../Images1/sink.jpg";  

const Furniture = () => {
  return (
    <section className="py-5 text-center m-4 p-4">
      <h2>OUR FURNITURES</h2>
      <p>There are many variations of passages of Lorem Ipsum</p>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <img src={kitchen} className="img2 img-fluid" alt="Kitchen" />
            
            <h5>Craft a culinary masterpiece with our elegant kitchen designs...</h5>
          </div>
          <div className="col-md-6">
            <img src={sink} className="img1 img-fluid" alt="Sink" />
            <h5>Redefine your space with our modern sink designs...</h5>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Furniture;