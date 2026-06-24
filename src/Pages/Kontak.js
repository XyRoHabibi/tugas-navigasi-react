import React from 'react'
import { Link,Outlet } from 'react-router-dom'
function Kontak() {
  return (
    <>
    <h1>Halaman Kontak</h1>
        <Link to={'email'}>E-MAIL</Link>
        <Link to={'alamat'}>Alamat</Link>
        <Outlet/>
    </>
  )
}

export default Kontak