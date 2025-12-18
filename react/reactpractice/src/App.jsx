import React from 'react'
import Header from './components/Header';
import About from './pages/About';
import Home from './pages/Home';
import SeeProducts from './pages/SeeProducts';
import StoreProducts from './pages/StoreProducts';
import DeleteProducts from './pages/DeleteProducts';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import {BrowserRouter,Route,Routes} from 'react-router-dom'



function App() {
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/about' element={<About/>}/>
      <Route path='/seeProducts' element={<SeeProducts/>}/>
      <Route path='/storeProducts' element={<StoreProducts/>}/>
      <Route path='/deleteProduct' element={<DeleteProducts/>}/>
      <Route path='/' element={<Home/>}/>
      <Route path='/signin' element={<Signin/>}/>
      <Route path='/signup' element={<Signup/>}/>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App



//import few things from react-router-dom
//destructor three things/bring in three things
//if you want to apply routing then you have to put the elements inside the <BrowserRouter> component
//enable routing for that component use - <BrowserRouter></BrowserRouter>
//if i click about the route is changed to /about 
//routing if i click about the /about page have to be rendered
//it is not redirecting ,it is loading in the same page
//it is showing in the single page-single page application - learn routing

