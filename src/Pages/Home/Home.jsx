import React from 'react'
import './Home.css'
import  Sidebar   from '../../Components/Sidebar/Sidebar.jsx'


const Home = ({sidebar}) => {
  return (
    <>
    <Sidebar sidebar={sidebar} />
    <div className={`container ${sidebar ? "" : "large-container"}`} >
        
    </div>
    
    </>
  )
}

export default Home