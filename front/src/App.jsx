import React from 'react'
import {BrowserRouter as Router,Route,Routes} from 'react-router-dom'
import Signup from './SIgnup'
import Login from './login'
import Home from './Home'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/Signup' element={<Signup/>}/>
        <Route path='/Home' element={<Home/>}/>
      </Routes>
    </Router>
  )
}

export default App