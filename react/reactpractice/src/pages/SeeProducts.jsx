import React, { useEffect } from 'react'
import { useState } from 'react'

function SeeProducts() {
  const [products,setproducts] = useState([])
  useEffect(()=>{
  fetch('https://ecommerce-fgku.onrender.com/seeProducts')
  .then(response=>response.json())
  .then(data=>setproducts(data.products))
  .catch((err)=>{console.log(err)})
  },[])

//make an api call to fetch the products
  return (
    <>
    <div>
      {
          products.map((p)=>{
          return <div key={p._id}>
            <img height={200} width={200} src={p.img} alt=''/>
            <p>{p.title}</p>
            <p>{p.price}</p>

          </div>
      })
      }
    </div>
    </>
  )
}

export default SeeProducts