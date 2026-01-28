import React from 'react'
import { Header } from './Header'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { useState } from 'react'
import { FaHome } from "react-icons/fa";
import { getCategories, getFoods } from '../../utlils'
import { Footer } from './Footer'
const baseUrl = "http://localhost:8000/api/"

export const Foods = () => {
    const {categId,searchedWord} = useParams()
    const [foods,setFoods] = useState([])
    let url = baseUrl
    if(categId) url += "foodsbycateg/" + categId
    else url += "foodsbysearch/" + searchedWord

    
    console.log(url);

    const navigate = useNavigate()
    useEffect(()=>{
        getFoods(url,setFoods)
    },[])
    console.log(foods);
    
  return (
    <div className='container'>
            <div className='header'>
                <p style={{color:"lightgreen"}} onClick={()=>navigate("/")}><FaHome  size={24}/></p>
                {categId?
                <h1>Our <span style={{color:"lightgreen"}}>{foods[0]?.name}</span></h1>
                :
                <h1>Searched {searchedWord}</h1>
                }
            </div>
                <div className='cards-container'>
        {foods&&foods.map((obj=>(
        <div onClick={()=>navigate("/foodsbycategory/"+obj.id)} className='card' key={obj.id}>
            <img src={obj.photo} alt="" />
            <h3>{obj.title}</h3>
            <p>Price: {obj.price}</p>
        </div>
        )))}
    </div>
    <Footer />
    </div>
  )
}
