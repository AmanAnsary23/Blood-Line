import { useState } from 'react'
import Home from './components/Home'
import Doctor from './components/Doctor'
import Donar from './components/Donar'
import EmergencyEleart from './components/EmergencyEleart'
import {BrowserRouter , Route , Routes} from 'react-router-dom';
import DovVari from './components/DovVari'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/donar' element={<Donar/>}/>
        <Route path='/doctor' element={<Doctor/>}/>
        <Route path='/emergency' element={<EmergencyEleart/>} />
        <Route path='/docvarifi' element={<DovVari/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
