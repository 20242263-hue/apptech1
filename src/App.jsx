import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  //const [like, setLike] = useState(false)

  return (
    <>
    <h1>Hoddy Partner!</h1>
    <Card cardTitle="First Card"/>
    <Card cardTitle="Second Card"/>
    </>
  )
}

const Card = ({cardTitle}) => {
    const [like, setLike] = useState(false)
  return (
    <>
    <h2>Welcome to Ram Ranch {cardTitle}</h2>
    <button onClick={() => setLike(!like)}>
      {like ? 'Unlike' : 'Like'}
    </button>
    </>  
)
}
export default App
