import React from 'react'
import { useNavigate } from 'react-router-dom'
import { IoMail } from "react-icons/io5";

export const Footer = () => {
    const navigate = useNavigate()
  return (
    <div className='footer'>
        <IoMail />
        <p>catering@gmail.com</p>
    </div>  )
}