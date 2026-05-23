import React from 'react'

export default function Ads() {
    const ads = [
        '/three.png',
        '/cashback.png',
        '/three.png',
        '/cashback.png'
    ]
  return (
    <div className='flex justify-between px-5 gap-[30px]'>
        {ads.map((ad, index) => (
            <img key={index} src={ad} alt="" />
        ))}
    </div>
  )
}
