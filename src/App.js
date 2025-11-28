import React from 'react'
import './App.css';
import Home from './Component/Pages/Home';
import Aboutme from './Component/Pages/Aboutme';
import Myproject from './Component/Pages/Myproject';
import Contact from './Component/Pages/Contact';
import Skill from './Component/Pages/Skill';
import Education from'./Component/Pages/Education';
import { Routes ,Route} from 'react-router-dom';
import Navbar from './Component/Navbar';

const App = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Routes>

        <Route path="/"element={<Home/>}/>
        <Route path="Aboutme"element={<Aboutme/>}/>
        <Route path="Skill"element={<Skill/>}/>
        <Route path="Myproject"element={<Myproject/>}/>
        <Route path="Education"element={<Education/>}/>
        <Route path="Contact"element={<Contact/>}/>
      </Routes>

      
    </div>
  )
}

export default App
