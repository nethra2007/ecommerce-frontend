import React from 'react'
import { useRef } from 'react'

function Signin() {
  let usernameRef = useRef(null)
  let passwordRef = useRef(null)
  async function handleSubmit(e)
  {
    e.preventDefault()
    let SigninUser = {username:usernameRef.current.value,password:passwordRef.current.value}
    let finalresult = await fetch('https://ecommerce-fgku.onrender.com/signin',{
      method:'POST',
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(SigninUser)
    })
    let ultimateresult = await finalresult.json()
    alert(`${ultimateresult.msg} ${ultimateresult.tokenKey}`)

  }
  return (
    <>
    <div style={{textAlign:"center"}}>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='username'>Username</label><br></br>
          <input ref={usernameRef} type='text' id='username'></input><br></br><br></br>
        </div>
        <div>
          <label htmlFor='password'>Password</label><br></br>
          <input ref={passwordRef} type='text' id='password'></input><br></br><br></br>
        </div>
        <button type='submit' style={{backgroundColor:"lightgreen"}}>Sign In</button>
      </form>
    </div>
    
    </>
  )
}

export default Signin
//