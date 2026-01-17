
import Header from './header'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Article from './Article'
import Contact from './Contact'
function App() {
  return (
    <div className="App">
      <Header />
      
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/article' element={<Article />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      
    </div>
  )
}

export default App
