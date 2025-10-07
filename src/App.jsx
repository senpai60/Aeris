import React from 'react'
import Home from './pages/Home'
import Navbar from './components/layouts/Navbar'

function App() {
  return (
    <div className='bg-zinc-950 text-zinc-200'>
      <Navbar/>
      <Home/>
    </div>
  )
}

export default App