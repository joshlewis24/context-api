import React,{useContext} from 'react'
import { QuizContext } from '../QuizContext.jsx'

const Question = () => {
  const { quizData, currentQuestionIndex } = useContext(QuizContext)
  const question = quizData[currentQuestionIndex]

  if (currentQuestionIndex >= quizData.length) {
    return null // no question after quiz ends
  }

  return (
    <div>{question.question}</div>
  )
}

export default Question
