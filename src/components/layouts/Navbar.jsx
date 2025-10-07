import React from 'react'

function Navbar() {
  return (
    <nav className='w-full main-px py-2 flex justify-between items-center bg-zinc-950 fixed top-0 left-0 z-[999]'>
        <h1 className='text-1xl'>Aeris*</h1>
        <div className="navlinks flex gap-4">
            {["porfolio","studio","journal","careers","get in touch"].map((text,i)=>
                <a key={i} href="" className='font-light leading-none uppercase text-[.8vw]'>{text}</a>
            )}
        </div>
    </nav>
  )
}

export default Navbar