
import './App.css'
import Navbar from './component/nabvar/Navbar'
import Home from './views/home/Home'
import Login from './views/login/Login'
import Myappoinments from './views/myappoinmetns/Myappoinments'
import Register from './views/register/Register'
import { Route, Routes } from 'react-router-dom'

function App() {


  return (
    <>
    <Navbar></Navbar>
    <Routes>
      <Route  path='/' element={<Home/>}/>
      <Route  path='/login' element={<Login/>}/>
      <Route  path='/register' element={<Register/>}/>
      <Route  path='/myappoinments' element={<Myappoinments/>}/>
    </Routes>
    </>
  )
}

export default App
