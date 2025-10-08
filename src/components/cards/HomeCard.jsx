import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useEffect } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

function HomeCard({cardData,cardDataIndex}) {

  useGSAP(()=>{
    const t1 = gsap.timeline()
    t1.from(".home-img-card",{
      y: -100,
      opacity: 0,
      duration: .5,
      ease: "power3.out",
    })
    t1.from(".card-img",{
      y: -10,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    })
    t1.from(".card-text",{
      y: 10,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      delay:.1
    },"same")
    t1.from(".card-btn",{
      y: 10,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      delay:.1
    },"same")

  },[cardDataIndex])
    
  return (
    <div className="home-img-card  w-full bg-zinc-950 mt-10 p-1 text-zinc-200 text-md">
      <div style={{backgroundImage:`url(${cardData[cardDataIndex].img})`}} className="card-img w-full h-[25vw] md:h-[8vw] bg-zinc-50 bg-center bg-cover"></div>
      <p className="card-text text-1xl md:text-[.8vw] mt-5 font-light">
        {cardData[cardDataIndex].p}
      </p>

      {/* group is the key here */}
      <a href="#" className="card-btn flex justify-between items-center mt-6 group">
        <p className="group-hover:text-zinc-50 group-hover:underline transition-colors">Learn more</p>

        <IoIosArrowRoundForward
          className="
            rotate-[-45deg] text-2xl rounded-full p-1
            transition-all duration-300
            group-hover:bg-zinc-200
            group-hover:text-zinc-950
          "
        />
      </a>
    </div>
  );
}

export default HomeCard;
