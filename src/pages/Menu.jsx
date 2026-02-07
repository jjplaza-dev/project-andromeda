import React from 'react'

const Menu = () => {
  return (
    <div className='w-[90vw] max-w-75 aspect-[1.5/2.5] absolute bottom-[50%] right-[50%] translate-y-[50%] translate-x-[50%] rounded flex flex-col justify-around items-center outline-5'>
        <button className='bg-amber-100 w-[90%] py-2 rounded'>New Game</button>
        <button className='bg-amber-100 w-[90%] py-2 rounded'>Load Game</button>
        <button className='bg-amber-100 w-[90%] py-2 rounded'>Option</button>
        <button className='bg-amber-100 w-[90%] py-2 rounded'>Log Out</button>
    </div>
  )
}

export default Menu