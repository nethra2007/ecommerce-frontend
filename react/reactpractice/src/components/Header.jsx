import React from 'react'
import {Link} from 'react-router-dom'
import Reactlogo from '../assets/react.svg'
//naming 
function Header() {
  return (
    <>
    <header style={{display:"flex",justifyContent:"space-between",border:"1px solid black",backgroundColor:"grey"}}>
        <img src={Reactlogo} alt="logo" />
        
        <nav>
            <Link to={'/'}>Home</Link>
            <Link to={'/about'}>About</Link>
            <Link to={'/seeProducts'}>SeeProducts</Link>
            <Link to={'/storeProducts'}>StoreProducts</Link>
            <Link to={'/deleteProduct'}>DeleteProducts</Link>
            <Link to={'/signup'}>Sign Up</Link>
            <Link to={'/signin'}>Sign in</Link>
        </nav>
    </header>
    </>
  )
}

export default Header
//<Link to={'/'}>Home</Link>//when i click this link which route it should go