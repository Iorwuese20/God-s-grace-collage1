// import React, { useEffect } from 'react'
import './Navbar.css'
import {  useState, useEffect } from 'react'
import logo from '../../assets/logo.png'

const Navbar = () => {

  const [sticky, setSticky] = useState("false");



  useEffect(()=>{
    window.addEventListener('scroll', ()=>{
      window.scrollY> 50 ? setSticky(true) : sticky(false);
    })
  })


  return (
    <nav className='container'>

      <img src={logo} alt="" className='logo'/>
        <ul>
          <li>Home</li>
          <li>Programs</li>
          <li>About us</li>
          <li>Campus</li>
          <li>Testimonials</li>
          <li><button className='btn'>Contact us</button></li>
        </ul>
    </nav>
  )
}

export default Navbar
