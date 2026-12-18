
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Books from './pages/Books'
import Home from './pages/Home'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import Profile from './pages/Profile'

import Auth from './pages/Auth'
import PNF from './pages/PNF'
import { useState } from 'react'
import Loader from './components/Loader'
import { Bounce, ToastContainer } from 'react-toastify'
import SingleBook from './pages/SingleBook'
import Success from './components/Success'
import Failure from './components/Failure'
import AdminDashboard from './admin/pages/AdminDashboard'
import AdminSidebar from './admin/components/AdminSidebar'
import AdminUsers from './admin/pages/AdminUsers'
import AdminBooks from './admin/pages/AdminBooks'
function App() {

  const [loading,setLoading] = useState(true)

  setTimeout(()=>{
    setLoading(false)
  },7000)

  return (
    <>
    
      <Routes>
        <Route path='/' element={ loading?<Loader/>:<Home />} />
        <Route path='/books' element={<Books />} />
        <Route path='/careers' element={<Careers />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth isFromRegister = {true} />} />
        <Route path='/:id/book' element={<SingleBook />} />
        <Route path='/payment-success' element={<Success />}/>
        <Route path='/payment-cancel' element={<Failure />}/>


        <Route path='/admin' element={<AdminDashboard />}/>
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-books" element={<AdminBooks />} />
        <Route path="/admin-users" element={<AdminUsers />} />
        
        <Route path='/*' element={<PNF />} />
      </Routes>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
    </>
  )
}

export default App
