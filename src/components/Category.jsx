import React from 'react'

export default function Category() {
 const categories = [
    'Акция',
    'Пицца',
    'Суши',
    'Напитки',
    'Закуски',
    'Комбо',
    'Десерты',
    'Соусы',
 ];
  return <div className='flex justify-between p-5'>
    {categories.map((category) => (
    <div key={category} className='btn btn-outline hover:border-warning hover:bg-warning'>{category}</div>
    ))}
  </div>;
  
}