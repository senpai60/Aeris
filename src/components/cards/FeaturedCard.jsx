import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

function FeaturedCard({ cardDataObject, index }) {
  const cardRef = useRef(null);
  const circleRef = useRef(null);

  useGSAP(() => {
    const card = cardRef.current;
    const circle = circleRef.current;

    // Initial state: hidden circle
    gsap.set(circle, { scale: 0, opacity: 0 });

    const moveCircle = (e) => {
      const rect = card.getBoundingClientRect();

      // Mouse position relative to card
      let x = e.clientX - rect.left;
      let y = e.clientY - rect.top;

      // Clamp inside bounds (with margin)
      x = gsap.utils.clamp(30, rect.width - 30, x);
      y = gsap.utils.clamp(30, rect.height - 30, y);

      // Move smoothly with easing
      gsap.to(circle, {
        x: x - rect.width / 2,
        y: y - rect.height / 2,
        duration: 0.25,
        ease: "power3.out",
      });
    };

    const showCircle = () => {
      gsap.to(circle, {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: "back.out(1.7)",
      });
    };

    const hideCircle = () => {
      gsap.to(circle, {
        scale: 0,
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });
    };

    // Event listeners
    card.addEventListener("mouseenter", showCircle);
    card.addEventListener("mousemove", moveCircle);
    card.addEventListener("mouseleave", hideCircle);

    // Cleanup
    return () => {
      card.removeEventListener("mouseenter", showCircle);
      card.removeEventListener("mousemove", moveCircle);
      card.removeEventListener("mouseleave", hideCircle);
    };
  });

  return (
    <div
      ref={cardRef}
      className="featured-card min-w-[300px] md:w-[350px] flex-shrink-0 relative overflow-hidden  cursor-pointer"
    >
      {/* Follow Circle */}
      <div
        ref={circleRef}
        className="circle-btn absolute top-1/2 left-1/2 w-24 h-24 bg-white mix-blend-difference 
                   rounded-full flex items-center justify-center text-black font-medium 
                   pointer-events-none"
      >
        <h1 className="text-sm select-none">Click Me</h1>
      </div>

      {/* Card Image */}
      <div
        style={{ backgroundImage: `url(${cardDataObject.img})` }}
        className="w-full h-[400px] bg-cover bg-center"
      ></div>

      <div className="text-sm text-zinc-400 mt-2 uppercase">
        {cardDataObject.type}
      </div>
      <div className="text-lg text-white font-medium mt-1 capitalize">
        {cardDataObject.name}
      </div>
    </div>
  );
}

export default FeaturedCard;
