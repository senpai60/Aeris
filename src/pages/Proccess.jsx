import React from "react";
import ProccessCard from "../components/cards/ProccessCard";

const processData = [
  {
    h: "Strategy",
    p: "We craft data-driven strategies that align with your vision and accelerate success. Rooted in research and market intelligence, every move supports sustainable growth. Through a holistic lens, we transform challenges into results.",
  },
  {
    h: "Concept Development",
    p: "From visual identity to core messaging, we build brands that forge deep connections and endure. Every detail is shaped with intention, ensuring consistency across every touchpoint.",
  },
  {
    h: "Art Direction & Design",
    p: "We create immersive, responsive digital experiences designed to engage and deliver results. With a user-first mindset, we craft seamless interactions that captivate and convert.",
  },
  {
    h: "Launch & Impact",
    p: "Presenting your brand to the world with confidence. Every detail is thoughtfully shaped to elevate your brand in today's digital landscape.",
  },
];

function Proccess() {
  return (
    <div className="w-full min-h-screen bg-zinc-950 pt-15 md:pt-25 pb-5">
      <div className="top w-full main-px">
        <div className="cards flex flex-col md:flex-row md:justify-center gap-6 md:gap-2 items-center">
          {processData.map((dataObject, i) => (
            <ProccessCard key={i} dataObject={dataObject} />
          ))}
        </div>
        <h1 className="text-3xl text-center md:text-left md:text-7xl md:mt-15 md:text-zinc-400">
          <div className="md:w-20 h-10 bg-zinc-950 inline-block"></div> We focus
          on art direction, design, and strategy to create work that connects.
          Each project is an opportunity to push boundaries, ensuring a seamless
          balance between creativity and functionality.
        </h1>
        
      </div>
      <div style={{backgroundImage:"url('images/vintage.jpg')"}} className="image w-full h-[70vh] bg-bottom bg-cover mt-30"></div>
    </div>
  );
}

export default Proccess;
