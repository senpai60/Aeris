import React from 'react'
import { HiMenu } from "react-icons/hi";
import { IoIosArrowRoundForward } from "react-icons/io";

function Navbar() {
  return (
    <nav className='w-full main-px py-5 flex justify-between items-center bg-zinc-950 fixed top-0 left-0 z-[999]'>
        <h1 className='text-1xl'>Aeris*</h1>
        <div className="navlinks hidden md:flex gap-4 items-center">
            {["porfolio","studio","journal","careers","get in touch"].map((text,i)=>
                <a key={i} href="" className='font-light leading-none uppercase text-[.8vw]'>{text}{i===4&&<IoIosArrowRoundForward className='inline text-2xl -rotate-45 ml-0 mb-2' />}</a>
            )}
        </div>
        <HiMenu className='md:hidden text-[5vw]' />

    </nav>
  )
}

export default Navbar