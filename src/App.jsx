import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import Video from './pages/Video/Video.jsx'
import Feed from './Components/Feed/Feed.jsx'

const App = () => {
   const[sidebar ,setSidebar ] = useState(true);
  return (
   <>
   <Navbar setSidebar={setSidebar}></Navbar>
   <Routes>
    <Route path='/' element ={<Home sidebar={sidebar} />}></Route>
    <Route path='/video/:categoryId/:videoId' element ={<Video></Video>}></Route>
    <Route path='/feed' element ={<Feed></Feed>}></Route>
   </Routes>
  
   </>
  )
}

export default App