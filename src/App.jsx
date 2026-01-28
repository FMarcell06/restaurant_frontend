import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './components/Home'
import { Foods } from './components/Foods'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Routes>
    <Route path='/' element={ <Home/> } />
        <Route path='/foodsbycategory/:categId' element={ <Foods /> } />
        <Route path='/foodsbysearch/:searchedWord' element={ <Foods /> } />
    </Routes>
    </BrowserRouter>
  )
}

export default App
