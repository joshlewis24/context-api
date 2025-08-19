import React, { useContext } from 'react';
import { QuizContext } from '../QuizContext.jsx';

const Result = () => {
  const { score, quizData, currentQuestionIndex, restartQuiz } = useContext(QuizContext);

  const isFinished = currentQuestionIndex >= quizData.length;

  if (!isFinished) return null;

  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      <h2>Quiz Completed 🎉</h2>
      <p>
        You scored <strong>{score}</strong> out of <strong>{quizData.length}</strong>
      </p>
      <button 
        onClick={restartQuiz} 
        style={{
          marginTop: "10px",
          padding: "10px 15px",
          borderRadius: "6px",
          border: "none",
          background: "#007bff",
          color: "white",
          cursor: "pointer"
        }}
      >
        Restart Quiz
      </button>
    </div>
  );
};

export default Result;
