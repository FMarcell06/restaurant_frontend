import React from 'react'
import { useQuery } from 'react-query';
import { getCategories } from '../../utlils';
import { useState } from 'react';
import { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { IoIosSearch } from "react-icons/io";
import { useNavigate } from 'react-router-dom';

export const Home = () => {
    const [categories,setCategories] = useState(null)
    const [word, setWord] = useState("")

  useEffect(()=>{
    getCategories(setCategories)
  },[])

  const navigate = useNavigate()
  console.log(categories);

  const handleSearch = () => {
    navigate("/foodsbysearch")
  }

  return (
    <div className='container'>
        <Header/>
        <form className='search' onSubmit={()=>navigate("/foodsbysearch/"+word)} >
            <input type="text" value={word} onChange={(e)=>setWord(e.target.value)} placeholder='search...' />
            <button><IoIosSearch /></button>
        </form>
        <h3 style={{textAlign:"center"}}>Cresten cuisine for every occasion!</h3>
        <div className='cards-container'>
        {categories&&categories.map((obj=>(
        <div onClick={()=>navigate("/foodsbycategory/"+obj.id)} className='card' key={obj.id}>
            <img src={obj.photo} alt="" />
            <h3>{obj.name}</h3>
            <p>{obj.descr}</p>
        </div>
            
        )))}
        </div>
        <Footer />
    </div>
  )
}
