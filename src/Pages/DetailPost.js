import React from 'react'
import { useParams } from 'react-router-dom'
function DetailPost() {
    const params=useParams()
  return (
    <>
    <h1>Berita {params.postId}</h1>
    <p>Detail Berita {params.postId}</p>
    </>
  )
}

export default DetailPost