import React, { useContext } from 'react';
import { QuizContext } from '../QuizContext.jsx';

const Option = () => {
  const { quizData, currentQuestionIndex, submitAnswer, selectedOption, isAnswered } = useContext(QuizContext);

  if (currentQuestionIndex >= quizData.length) return null; // hide after quiz

  const question = quizData[currentQuestionIndex];

  return (
    <div>
      {question.options.map((option, index) => {
        let bg = "#f9f9f9";
        if (isAnswered) {
          if (option === question.answer) bg = "#c8e6c9"; // green for correct
          else if (option === selectedOption) bg = "#ffcdd2"; // red for wrong
        }
        return (
          <button
            key={index}
            onClick={() => submitAnswer(option)}
            disabled={isAnswered}
            style={{
              display: "block",
              margin: "8px 0",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              cursor: isAnswered ? "not-allowed" : "pointer",
              background: bg
            }}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
};

export default Option;
