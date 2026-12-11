import React, { StrictMode } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
   <StrictMode>
    
   <Header/>
   <Outlet/>
   <Footer/>
   
   </StrictMode>
  )
}
