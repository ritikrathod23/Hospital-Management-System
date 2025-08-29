import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import AllUser from './pages/AllUser'
import BookAppointment from './pages/BookAppointment'

function App() {

  return (
   <>
   <div className='bg-zinc-800 text-white'> 
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/register' element={<Register/>} />
    <Route path='/login' element={<Login/>} />
    <Route path='/dashboard' element={<Dashboard/>} />
    <Route path='/allusers' element={<AllUser/>} />
    <Route path='/book-apt' element={<BookAppointment/>} />
   </Routes>
   </BrowserRouter>
   </div>

   </>
  )
}

export default App
