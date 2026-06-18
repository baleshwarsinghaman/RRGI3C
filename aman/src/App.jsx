import { useState } from 'react'
import './App.css'
import Portfolio from './Hooks/Portfolio'
import Grandfather from './Hooks/Propsdrilling/Grandfather'


function App() {
  return (
    <brwserRouter>
      <Routes>
        <route path ='/Grandfather' element = {<Grandfather/>}></route>
      </Routes>
    </brwserRouter>
  )
}