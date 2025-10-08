import React from 'react'
import { BsPlusLg } from "react-icons/bs";


function ProccessCard({dataObject}) {
  return (
    <div className='md:w-[600px] md:h-[400px] bg-zinc-900 p-10'>
        <BsPlusLg className='text-7xl font-extralight' />
        <h1 className='text-3xl font-medium mt-5' >{dataObject.h}</h1>
        <p className='mt-10'>{dataObject.p}</p>
    </div>
  )
}

export default ProccessCard