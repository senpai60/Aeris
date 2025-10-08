import React from "react";

function BePart() {
  return (
    <div className="w-full h-screen   mt-5 pt-20 relative">
      <div className="top main-px lg:h-[20vh] pb-30 flex justify-between items-start lg:items-end mb-15 md:mb-8">
        <div className="heading">
          {["Be a part", "of the Aeris team"].map((text, i) => (
            <h1
              key={i}
              className={`font-light md:text-4xl mb-2 ${
                i === 0 ? "text-zinc-400" : ""
              }`}
            >
              {text}
            </h1>
          ))}
        </div>
        <div className="para w-[80vw] lg:w-1/3">
          <p className="text-[3vw] md:text-[.8vw] md:font-light">
            At Aeris, we believe in designing with purpose and creativity. We're
            always looking for passionate, talented individuals to join us and
            help push boundaries. Explore our open roles below.
          </p>
        </div>
      </div>
      <div className="h-[1px] w-full mb-10 bg-zinc-800 absolute top-45 z-10"></div>
      <div
        style={{ backgroundImage: "url('images/office.jpg')" }}
        className="img w-full h-[80vh] bg-center bg-cover absolute bottom-0"
      ></div>
    </div>
  );
}

export default BePart;
