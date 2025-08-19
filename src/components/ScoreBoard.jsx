import React, { useContext } from 'react';
import { QuizContext } from '../QuizContext.jsx';

const Scoreboard = () => {
  const { score, quizData, currentQuestionIndex } = useContext(QuizContext);

  const total = quizData.length;
  const progressCount = Math.min(currentQuestionIndex + 1, total); // prevent 3/2
  const progressPercent = (progressCount / total) * 100;

  return (
    <div style={{ marginBottom: "15px" }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px 15px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        background: "#f7f7f7"
      }}>
        <span><strong>Score:</strong> {score}</span>
        <span><strong>Progress:</strong> {progressCount} / {total}</span>
      </div>

      {/* Progress bar */}
      <div style={{
        height: "10px",
        width: "100%",
        background: "#ddd",
        borderRadius: "5px",
        marginTop: "8px"
      }}>
        <div style={{
          height: "100%",
          width: `${progressPercent}%`,
          background: "#4caf50",
          borderRadius: "5px"
        }}></div>
      </div>
    </div>
  );
};

export default Scoreboard;
