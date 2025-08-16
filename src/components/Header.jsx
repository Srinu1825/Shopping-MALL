import React from 'react'

const Header = () => {
  return (
    <div className='headerSection'>
        <div className='left'>
            <div className='title'>
               <h2>Shopping Mall</h2> 
            </div>
        </div>

        <div className='center'>
            <ul>
            <a href="#"><li>Men</li></a>
             <a href="#"><li>Women</li></a>
            <a href='#'><li>Children</li></a>
             <a href='#'><li>Beauty</li></a>
            </ul>
        </div>
        <div className='search'>
            <input type="text" placeholder='Search'/>
        </div>
        <div className='right'>

            <div className='signin'>

           <button> Signin</button>
           <button> Signup</button>
            </div>
            <div className='cart'>
                Cart
            </div>
        </div>
    </div>
  )
}

export default Header