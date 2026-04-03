import { useState } from 'react'
import "./assets/scss/main.scss"
import { Header } from './components/Header'
import { Homepage } from './pages/Homepage'
import { Locationpage } from './pages/Locationpage'
import { Cartpage } from './pages/Cartpage'
import { Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Productpage } from './pages/Productpage'
import { Favoritepage } from './pages/Favoritepage'

function App() {

  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/location" element={<Locationpage />} />
          <Route path="/cart" element={<Cartpage />} />
          <Route path='/productpage/:id' element={<Productpage />} />
          <Route path='/favorite' element={<Favoritepage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
