import React from 'react'
import Navbar from './components/Navbar'
import Form from './components/Form'
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import About from './components/About';
import Services from './components/Services';
 import { ToastContainer } from 'react-toastify';
import Login from './components/Login';
import SignUp from './components/SignUp';

const App = () => {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        // transition={Bounce}
      />
    <Navbar />
      <div>
        <Routes>
          <Route path='/' element={<Form />} />
          <Route path='/form' element={<Form />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<SignUp/>} />
          <Route path='/about' element={<About />} />
          <Route path='/services' element={<Services / >} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
