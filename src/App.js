import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
import Home from './Pages/Home';
import About from './Pages/About';
import Kontak from './Pages/Kontak';  // Impor Kontak
import Email from './Pages/Email';    // Impor Email
import Alamat from './Pages/Alamat';  // Impor Alamat
import Notfound from './Pages/Notfound';
import Post from './Pages/Post';
import DetailPost from './Pages/DetailPost';

function App() {
  return (
    <>
      <nav>
        <NavLink to={'/'}>Home</NavLink>
        <NavLink to={'/About'}>About</NavLink>
        <NavLink to={'/Kontak'}>Kontak</NavLink>
        <NavLink to={'/post'}>Post</NavLink>
      </nav>
      <hr />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About />}/>
        <Route path='/kontak' element={<Kontak/>}>
          <Route index element={<Alamat/>}/>
          <Route path='email' element={<Email/>}/>
          <Route path='alamat' element={<Alamat/>}/>
        </Route>
        <Route path='*' element={<Notfound/>}/>
        <Route path='/post' element={<Post/>}>
          <Route path=':postId' element={<DetailPost/>}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
