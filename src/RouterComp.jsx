import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { First, Home, About } from './pages'

export default function RouterComp() {
  return (
    <BrowserRouter>
      <header style={{ padding: 12 }}>
        <nav>
          <Link to="/">First</Link> | <Link to="/home">Home</Link> | <Link to="/about">About</Link>
        </nav>
      </header>

      <main style={{ padding: 12 }}>
        <Routes>
          <Route path="/" element={<First />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
