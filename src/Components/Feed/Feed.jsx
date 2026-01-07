import React from 'react'
import './Feed.css'
import thumbnail1 from '../../assets/thumbnail1.jpg'
import thumbnail2 from '../../assets/thumbnail2.jpg'
import thumbnail3 from '../../assets/thumbnail3.jpg'    
import thumbnail4 from '../../assets/thumbnail4.jpg'
import thumbnail5 from '../../assets/thumbnail5.jpg'
import thumbnail6 from '../../assets/thumbnail6.jpg'
import thumbnail7 from '../../assets/thumbnail7.jpg'
import thumbnail8 from '../../assets/thumbnail8.jpg'

const Feed = () => {
  return (
    <>
    <div className='card'>
        <img src={thumbnail1} alt="" />
        <h2>Best Channel to learn coding that help you to be a web developer</h2>
        <h3>chai and code</h3>
        <p>15k view & bull; 2 days ago</p>
    </div>
      <div className='card'>
        <img src={thumbnail2} alt="" />
        <h2>Best Channel to learn coding that help you to be a web developer</h2>
        <h3>chai and code</h3>
        <p>15k view & bull; 2 days ago</p>
    </div>
      <div className='card'>
        <img src={thumbnail3} alt="" />
        <h2>Best Channel to learn coding that help you to be a web developer</h2>
        <h3>chai and code</h3>
        <p>15k view & bull; 2 days ago</p>
    </div>
      <div className='card'>
        <img src={thumbnail4} alt="" />
        <h2>Best Channel to learn coding that help you to be a web developer</h2>
        <h3>chai and code</h3>
        <p>15k view & bull; 2 days ago</p>
    </div>
      <div className='card'>
        <img src={thumbnail5} alt="" />
        <h2>Best Channel to learn coding that help you to be a web developer</h2>
        <h3>chai and code</h3>
        <p>15k view & bull; 2 days ago</p>
    </div>  <div className='card'>
        <img src={thumbnail6} alt="" />
        <h2>Best Channel to learn coding that help you to be a web developer</h2>
        <h3>chai and code</h3>
        <p>15k view & bull; 2 days ago</p>
    </div>  <div className='card'>
        <img src={thumbnail7} alt="" />
        <h2>Best Channel to learn coding that help you to be a web developer</h2>
        <h3>chai and code</h3>
        <p>15k view & bull; 2 days ago</p>
    </div>  <div className='card'>
        <img src={thumbnail8} alt="" />
        <h2>Best Channel to learn coding that help you to be a web developer</h2>
        <h3>chai and code</h3>
        <p>15k view & bull; 2 days ago</p>
    </div>
    </>
    
  )
}

export default Feed