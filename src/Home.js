import React from 'react'
import { useNavigate } from 'react-router-dom';
function Home() {
    const navigate = useNavigate();
  return (
    <div>
        <h1>Home page </h1>
        <button  className='App-button'onClick={() => navigate('/contact')}>Go to Contact Page</button>
    </div>
  )
}

export default Home
