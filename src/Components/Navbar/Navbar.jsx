import React from 'react'
import logo from '../../assets/logo.png'
import menu from '../../assets/menu.png'
import './Navbar.css'
import search from '../../assets/search.png'
import upload from '../../assets/upload.png'
import more from '../../assets/more.png'
import notification from '../../assets/notification.png'
import user_profile  from '../../assets/user_profile.jpg'  


const Navbar = ({setSidebar}) => {
  return (
    <>
    <nav className='flex-div'> 
        <div className="nav-left flex-div">
        <img className='menu-icon'onClick={() => setSidebar(prev => prev===false?true:false)} src={menu} alt="" />
         <img className='logo' src={logo} alt="" />
         </div>

         <div className="nav-middle flex-div">
        <input type="text" placeholder='Search' />
        <img src={search} className= "search"alt="" />    
        </div>

        <div className="nav-right flex-div">
            <img src={upload} alt="" />
             <img src={more} alt="" />
              <img src={notification} alt="" />
               <img src={user_profile} className='user' alt="" />
        </div>

    </nav>
    </>
  )
}

export default Navbar