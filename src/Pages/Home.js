import React from 'react'
import { useNavigate } from 'react-router-dom'
function Home() {
  const navigasi=useNavigate()
  const toKontak=()=>{
    navigasi('kontak')

  }
  return (
    <>
    <h1>Halaman Home</h1>
    <button onClick={toKontak}>Hubungi Kami</button>
    </>
  )
}

export default Home