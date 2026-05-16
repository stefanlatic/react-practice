import  { useState } from 'react'

function Card1( {submit} ) {

  return (
    <div className='card1-container'>
        <button className="btn-class-name" onClick={submit}>
            <span className="back"></span>
            <span className="front"></span>
        </button>
        <p className='p-btn'>Let's counter</p>
    </div>
  )
}

export default Card1