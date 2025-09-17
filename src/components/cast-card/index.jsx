import React from 'react'
import "./index.scss"

function CastCard({img , name, character }) {
  return (
    <div className='cast-card'>
      <img src={img} alt="" className='cast-card__img' />
      <p className='cast-card__name'>{name}</p>
      <p className='cast-card__character'>{character}</p>
    </div>
  )
}

export default CastCard;
