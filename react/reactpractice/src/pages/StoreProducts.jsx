import React from 'react'
import { useRef } from 'react'
function StoreProducts() {

    let titleRef = useRef(null)
    let priceRef = useRef(0)
    let imgRef = useRef(null)
    async function handleSubmit()
    {
        let Productdata = {title:titleRef.current.value,price:priceRef.current.value,img:imgRef.current.data}
        let finalresult = await fetch('https://ecommerce-fgku.onrender.com/storeProducts',{
            method:'POST',
            headers:{"content-type":"application/json"},
            body:JSON.stringify(Productdata)
        })
        let ultimateresult = await finalresult.json()
        alert(`${ultimateresult.msg}`)
        

    }
  return (
    <>
    <div style={{textAlign:"center"}}>
        <h2>Add Products</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor='title'>Title</label><br></br>
                <input ref={titleRef} type='text' id='title'></input>
            </div>
            <div>
                <label htmlFor='price'>Price</label><br></br>
                <input ref={priceRef} type='number' id='price'></input>
            </div>
            <div>
                <label htmlFor='img'>Image Link</label><br></br>
                <input ref={imgRef} type='text' id='img'></input>
            </div><br></br>
            <button type='submit' style={{backgroundColor:"lightgreen"}}>Add Products</button>
            
        </form>
    </div>


    </>
  )
}

export default StoreProducts