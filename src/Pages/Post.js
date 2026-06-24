import React from 'react'
import { Link,Outlet } from 'react-router-dom'
function Post() {
  return (
    <>
        <Link to={'1'}>post 1</Link>
        <Link to={'2'}>post 2</Link>
        <Link to={'3'}>post 3</Link>
        <Outlet/>
    </>
  )
}

export default Post