
import React from 'react'

import Home from './page/Home/Home';
import { Route, Routes } from 'react-router-dom';
import About from './page/About/About';
import Contact from './page/Contact/Contact';
import Shop from './page/Shop/Shop';
import Navbar from './componets/Navbar';
import Footer from './componets/Footer';

const App = () => {
  return (
    <div>
      <Navbar/>
<Routes>
  <Route path='/' element= {<Home/>}/>
  <Route path='/about' element= {<About/>}/>
  <Route path='/contact' element= {<Contact/>}/>
  <Route path='/shop' element= {<Shop/>}/>
</Routes>


<Footer/>
    </div>
  )
}

export default App