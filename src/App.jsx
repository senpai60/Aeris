import React from 'react'
import Home from './pages/Home'
import Navbar from './components/layouts/Navbar'
import About from './pages/About'
import Featured from './pages/Featured'
import BePart from './pages/BePart'
import Proccess from './pages/Proccess'
import HugeLinks from './pages/HugeLinks'

function App() {
  return (
    <div className='bg-zinc-950 text-zinc-200 '>
      <Navbar/>
      <Home/>
      <About/>
      <Featured/>
      <BePart/>
      <Proccess/>
      <HugeLinks/>
    </div>
  )
}

export default App