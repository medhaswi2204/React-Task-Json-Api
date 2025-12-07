import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import './App.css'
import {Routes, Route} from 'react-router-dom'

import Home from './Components/Home'
import Create from './Components/Create'
import Edit from './Components/Edit'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home></Home>} ></Route>
        <Route path='/create' element={<Create></Create>} ></Route>
        <Route path='/edit/:userid' element={<Edit></Edit>} ></Route>
      </Routes>
    </>
  )
}

export default App
