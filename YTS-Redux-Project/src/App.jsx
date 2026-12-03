import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'




function App() {
  return (
    <div>
      <Routes>
        <Route element= { <Layout />}>
          <Route path="/" element={<Home/>} />
          <Route path="/movie/:id" element={<MovieDetail/>} />
        </Route>
      </Routes>
    </div>
  )
}

export default App