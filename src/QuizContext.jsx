import React, { createContext, useState, useEffect } from 'react';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [quizData, setQuizData] = useState([
    {
      id: 1,
      question: "What is the capital of France?",
      options: ["Paris", "Berlin", "Madrid", "Rome"],
      answer: "Paris"
    },
    {
      id: 2,
      question: "Which language is used in React?",
      options: ["Python", "JavaScript", "C++", "Java"],
      answer: "JavaScript"
    }
  ]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null); // track selected option
  const [isAnswered, setIsAnswered] = useState(false); // lock answer after click

  // Randomize question order once at start
  useEffect(() => {
    setQuizData((prev) => [...prev].sort(() => Math.random() - 0.5));
  }, []);

  const nextQuestion = () => {
    setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const submitAnswer = (option) => {
    if (!isAnswered) {
      setSelectedOption(option);
      setIsAnswered(true);
      if (quizData[currentQuestionIndex].answer === option) {
        setScore((prevScore) => prevScore + 1);
      }
    }
  };

  const restartQuiz = () => {
    setQuizData((prev) => [...prev].sort(() => Math.random() - 0.5)); // reshuffle
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  return (
    <QuizContext.Provider
      value={{
        quizData,
        currentQuestionIndex,
        score,
        nextQuestion,
        submitAnswer,
        selectedOption,
        isAnswered,
        restartQuiz
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};
