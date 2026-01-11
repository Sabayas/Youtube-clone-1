import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'



const App = () => {
   const[sidebar ,setSidebar ] = useState(true);
  return (
   <>
   <Navbar setSidebar={setSidebar}></Navbar>
   <Routes>
    <Route path='/' element ={<Home sidebar={sidebar} />}></Route>
    
    
   </Routes>
  
   </>
  )
}

export default App