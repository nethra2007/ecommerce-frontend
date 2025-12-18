import React from 'react'

function Card(props) {
  return (
    <>
    <div style={{border:'1px solid black'}}>
    <img src={props.img} alt={props.movie}/>
    <p>Name:{props.movie}</p>
    <p>Rating:{props.rating}</p>
    </div>
    </>
  )
}

export default Card