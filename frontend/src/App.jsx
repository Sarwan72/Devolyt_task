import { useState } from 'react'
import { Routes, Route,Navigate } from "react-router-dom";

import './App.css'
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import FotgetPassword from './pages/ForgetPassword';

function App() {
  

  return (
       <div className='min-h-screen'>
         <Routes>
            <Route path="/" element={<Navigate to="/signup" replace/>}/>
            <Route path="/signup" element={<SignUp/>}/>
            <Route path="/login" element={<SignIn/>}/>
            <Route path="/forgetpassword" element={<FotgetPassword />}/>
         </Routes>
       
       </div>
  )
}

export default App
