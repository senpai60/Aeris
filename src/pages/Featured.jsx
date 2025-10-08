import React from "react";
import FeaturedCard from "../components/cards/FeaturedCard";

const featuredCardData = [
  {
    type: "PHOTOGRAPY",
    name: "Craftsmith",
    img: "https://images.unsplash.com/photo-1670271489599-1f9329e5cd6d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    type: "GROWTH MARKETING",
    name: "Frame club",
    img: "https://plus.unsplash.com/premium_photo-1668165258036-c821b490d5b7?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    type: "BRANDING",
    name: "Harmony",
    img: "https://images.unsplash.com/photo-1743001345857-43f49c3faae5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    type: "BRAND STRATEGY",
    name: "Sway",
    img: "https://images.unsplash.com/photo-1739733901481-a467cfb0076f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    type: "BRANDING",
    name: "Nomad",
    img: "https://images.unsplash.com/photo-1743764179699-d3038d1a93e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

function Featured() {
  return (
    <div className="w-full  bg-zinc-950 main-px py-10">
      <h1 className="text-2xl mt-20">Featured Projects</h1>
      <div className="featured-cards flex gap-10 md:gap-13 overflow-x-auto py-10 scrollbar-none md:flex-wrap md:justify-center">
        {featuredCardData.map((cardDataObject, index) => (
          <FeaturedCard
            key={index}
            cardDataObject={cardDataObject}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export default Featured;
