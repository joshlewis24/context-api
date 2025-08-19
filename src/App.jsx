import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Question from './components/Question'
import NextButton from './components/NextButton'
import Option from './components/Option'
import Result from './components/Result'
import Scoreboard from './components/ScoreBoard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Scoreboard/>
     <Question/>
     <Option/>
     <NextButton/>
     
     <Result/>
     
    </>
  )
}

export default App
