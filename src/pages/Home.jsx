import React, { useState } from "react";
import HomeCard from "../components/cards/HomeCard";

const topRightH = [
  "Brand strategy",
  "Print design",
  "Product design",
  "Social media marketing",
  "& More",
];
const bgImg = "images/bg-home.jpg";
const cardData = [
  {
    p: "Specializing in a diverse range of industries",
    img: "https://images.unsplash.com/photo-1596725668413-d91baf68d9ce?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    p: "Crafting bold identities that connect brands with their audience through purpose and personality.",
    img: "https://images.unsplash.com/photo-1608228088998-57828365d486?q=80&w=1082&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    p: "Transforming ideas into tactile experiences through expressive layouts, textures, and storytelling.",
    img: "https://images.unsplash.com/photo-1571867424485-369464ed33cc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    p: "Designing intuitive products that blend function and emotion to elevate everyday interactions.",
    img: "https://images.unsplash.com/photo-1585834377284-e86d9f5c647c?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    p: "Building campaigns that engage, inspire, and grow communities across digital platforms.",
    img: "https://images.unsplash.com/photo-1759772238808-6ce358fab418?q=80&w=1123&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

function Home() {
  const [cardDataIndex, setcardDataIndex] = useState(0);
  const changeCardData = (i) => {
    setcardDataIndex(i);
  };
  return (
    <div
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="w-full h-screen relative"
    >
      {/* main content from here */}

      <div className="top-right bottom-10  md:w-102 md:h-100 absolute md:z-10 md:right-32 md:top-30 main-px text-zinc-900">
        {topRightH.map((text, i) => (
          <h1
            onClick={() => changeCardData(i)}
            key={i}
            className={`
      text-zinc-950 text-2xl/4 font-medium mt-5 cursor-pointer
      relative
      before:content-['*']
      before:mr-1
      before:transition
      ${cardDataIndex === i ? "before:opacity-100" : "before:opacity-0"}
    `}
          >
            {text}
          </h1>
        ))}

        <HomeCard cardData={cardData} cardDataIndex={cardDataIndex} />
      </div>
      <div className="bot-left bottom-130 md:w-120 absolute md:bottom-15 main-px text-zinc-900">
        <h1 className="font-medium text-3xl">
          Crafting experiences that spark emotion.
        </h1>
        <p className="text-sm/5 mt-5">
          Welcome into the future of digital innovation, where imaginative
          design merges seamlessly with cutting-edge tech. As branding pioneers,
          we shape bold identities and elevate online experiences to help your
          brand thrive.
        </p>
        <h1 className="font-bold mt-5">100+</h1>
        <h1 className="font-medium">Satisfied clients</h1>
      </div>
    </div>
  );
}

export default Home;
