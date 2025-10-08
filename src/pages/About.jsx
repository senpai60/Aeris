import React from "react";

const para = [
  "We pride ourselves on being more than a typical design studio — we're a vibrant collective of imaginative thinkers committed to bringing ideas to life through cutting-edge design. Driven by collaboration and a passion for excellence, we partner closely with our clients to deeply understand their vision and goals. Every solution we craft is tailor-made to not only meet but surpass expectations. From initial concept to final execution, our creative expertise ensures bold, lasting results.",
  
  "Fueled by an unwavering drive for excellence, we constantly redefine what’s possible in design by questioning conventions and venturing beyond the expected. Grounded in strong design fundamentals and guided by meticulous attention to detail, our work embodies both precision and artistry. From branding to web interfaces and immersive digital experiences, we infuse every project with bold creativity and strategic intent — delivering results that not only connect with audiences but leave a lasting mark."
];

const bgImage = 'https://images.unsplash.com/photo-1747741744139-663023d082bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'


function About() {
  return (
    <div className="w-full  bg-zinc-950 main-px py-15">
      <div className="top">
        <h1 className="text-3xl md:text-4 xl lg:text-9xl mb-4">
          <span className="text-[3vw] md:text-[.5vw] mr-10 pb-10 font-light">Studio</span>We believe in slow design. In thoughtful
          friction. In design that whispers, then lingers.
        </h1>
      </div>
      <div className="bot flex flex-col md:flex-row md:items-center md:gap-20 md:mt-20">
        <div
          style={{
            backgroundImage: `url(${bgImage})`,
          }}
          className="img h-60 md:h-85 md:bg-left w-full md:w-1/3 bg-center bg-cover mb-4"
        ></div>
        {para.map((text,i)=>
            <p className="text-[3.16vw] md:w-1/3  md:text-[1vw] mb-4 font-light" key={i}>{text}</p>
        )}
      </div>
    </div>
  );
}

export default About;
