import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FaHome } from "react-icons/fa";

export const Header = () => {
    const navigate = useNavigate()
  return (
    <div className='header'>
        <p style={{color:"lightgreen"}} onClick={()=>navigate("/")}><FaHome  size={24}/></p>
        <h1>Catering service</h1>
    </div>
  )
}

