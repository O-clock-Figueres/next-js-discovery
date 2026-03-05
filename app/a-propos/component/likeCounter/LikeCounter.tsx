"use client"

import { useState } from "react"

export default function LikeCounter() {
  const [like, setLike] = useState(10)

  const handleClick = () => {
    setLike((prevLike) => prevLike + 1)
  }

  return <button onClick={handleClick}>{like}</button>
}
