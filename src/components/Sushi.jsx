import React from 'react'

export default function sushi() {
const Sushi = [
    '/Sushi.png',
    '/Sushi.png',
    '/Sushi.png',
    '/Sushi.png',
    '/Sushi.png',
    '/Sushi.png',
    '/Sushi.png',
    '/Sushi.png',
]    
  return (
    <div className='flex flex-wrap justify-between px-5 gap-[60px] '>
        {Sushi.map((Sushi) => (
            <img  src={Sushi} alt="" />
        ))}
        </div>
  )
}
