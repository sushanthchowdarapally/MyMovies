import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './Components/Login'
import Home from './Components/Home'
import ProtectRouter from './Components/ProtectRouter'
import HomeHeader from './Components/HomeHeader'
import Popular from './Components/Popular'
import './App.css'
import PopMovDetails from './Components/PopMovDetails'
import Search from './Components/Search'
import User from './Components/User'
import PageNotFound from './Components/PageNotFound'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<ProtectRouter><Home /></ProtectRouter>} />
        <Route path='/popular' element={<Popular />} />
        <Route path='/movies/:id' element={<PopMovDetails/>}/>
        <Route path='/user' element={<User />} />
        <Route path='/search' element={<Search />} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  )

}

export default App
