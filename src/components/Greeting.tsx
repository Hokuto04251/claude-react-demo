import { useState, useEffect } from 'react'

function Greeting() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div>
      <h2>現在時刻: {currentTime.toLocaleString('ja-JP')}</h2>
    </div>
  )
}

export default Greeting