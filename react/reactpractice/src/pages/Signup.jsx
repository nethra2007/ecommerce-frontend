import React from 'react'
import { useRef } from 'react'

function Signup() {
  //state variables
  // const [username,setusername]=useState('')
  // const [email,setemail] =useState('')
  // const [password,setpassword] =useState('')
  //for every key stroke useState will re-render it
  //if you use useref you dont have to use event because it acts like e.target.value instead .current.value
  //handle Submit
  //useEffect()

  let usernameRef = useRef(null)
  let emailRef = useRef(null)
  let passwordRef = useRef(null)
  async function handleSubmit(e)//e->event object
  { 
    e.preventDefault()//to stop page reload
    let Userdata={username:usernameRef.current.value,email:emailRef.current.value,password:passwordRef.current.value}
    //whatever the values i have in event object i destructure it
    let finalresult = await fetch('https://ecommerce-fgku.onrender.com/signup',{
    method:'POST',
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(Userdata)
    }) 
    let ultimateresult = await finalresult.json();
    alert(`${ultimateresult.msg}`)
  } 
  //input validation is still remaining
  //because user 

//previously we are using an event to target the value
//here we are using a ref to target the value
//once everything is finished and sumbitted form tag will convert it to an event object
  return (
    <>
    <div style={{textAlign:'center'}}>
      <h2>Sign Up Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='username'>Username</label><br></br>
          <input ref={usernameRef} id="username" type="text"/>

        </div>
        <div>
          <label htmlFor='email'>Email</label><br></br>
          <input ref={emailRef} id="email" type="text" />

        </div>
        <div>
          <label htmlFor='password'>Password</label><br></br>
          <input ref={passwordRef} id="password"type="password"/>

        </div><br></br>
        <button type='submit' style={{backgroundColor:"lightgreen"}}>Register</button>
      </form>
    </div>
    </>
  )
}

export default Signup

//onSubmit is an event handler/event listener,when we submit it will convert the inputs to an object
//these details will be stored in an event object
//we dont send the data as an object to the request body,after going to server we destructure it 
//we only send it as string
//if we send it as a string then encryption will be fine
//we convert it to string
//there in the