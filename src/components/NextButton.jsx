import React, { useContext } from 'react';
import { QuizContext } from '../QuizContext.jsx';

const NextButton = () => {
  const { nextQuestion, currentQuestionIndex, quizData, isAnswered } = useContext(QuizContext);

  const isFinished = currentQuestionIndex >= quizData.length;
  if (isFinished) return null; // hide completely if already finished

  return (
    <button 
      onClick={nextQuestion} 
      disabled={!isAnswered} // only enable after answering
      style={{
        marginTop: "10px",
        padding: "10px 15px",
        borderRadius: "6px",
        border: "none",
        background: isAnswered ? "#007bff" : "#aaa",
        color: "white",
        cursor: isAnswered ? "pointer" : "not-allowed"
      }}
    >
      {currentQuestionIndex === quizData.length - 1 ? "Finish" : "Next"}
    </button>
  );
};

export default NextButton;
