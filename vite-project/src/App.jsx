import { useState } from 'react'
import Header from './all/Section1/Header.jsx'
import Body from './all/Section2/Body.jsx'
import Footer from './all/Section3/Footer.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Body/>
      <Footer/>
    </>
  )
}

export default App
