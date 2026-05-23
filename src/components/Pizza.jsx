import React from 'react'

export default function Pizza() {
const Pizza  = [
    '/pizza.png',
    '/pizza.png',
    '/pizza.png',
    '/pizza.png',
    '/pizza.png',
    '/pizza.png',
    '/pizza.png',
    '/pizza.png',
]
  return (
     <div className='flex flex-wrap justify-between px-5 gap-[60px] '>
        {Pizza.map((Pizza) => (
            <img  src={Pizza} alt="" />
        ))}
        </div>
  )
}
