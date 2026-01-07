import React from "react";

import "./Carousel.css";

function Carousel() {
    return (
        <div className="carousel slide" id="herocarousel" data-bs-ride="carousel" >
            <div className="carousel-indicators" >
                <button data-bs-target="#herocarousel" data-bs-slide-to="0" className="active"></button>
                <button data-bs-target="#herocarousel" data-bs-slide-to="1"></button>
            </div>


            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src="/vite.svg" className="d-block w-100 active hero-img" ></img>
                    </div>
                     <div className="carousel-item active">
                    <img src="/almond-sticks.webp" className="d-block w-100 hero-img "></img>
                </div>
            </div>
       

       <button className="carousel-control-prev" type="button" data-bs-target="#herocarousel"  data-bs-slide="prev">
     <span className="carousel-control-prev-icon"></span>


       </button>
       <button className="carousel-control-next" type="button" data-bs-target="#herocarousel" data-bs-slide="next" >
      <span className="carousel-control-next-icon"></span>


       </button>


        </div>


    )
}

export default Carousel;

