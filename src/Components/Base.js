 import React from 'react'
import CustomNavbar from './CustomNavbar'
import Footer from '../Pages/Footer'
 
 const Base = ({title="Welcome to our website",children}) => {
   return (
     <div className='conatiner-fluid p-0 m-0'>

           <CustomNavbar/>
          {children}

          <Footer/>

     </div>
   )
 }
 
 export default Base
 