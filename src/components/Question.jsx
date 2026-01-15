import React from "react";
import "../index.css";

const Question = ({ question, options, onAnswer }) => (
  <div className="question-block">
    <h2>{question}</h2>
    <div className="options">
      {options.map((option) => (
        <button key={option} onClick={() => onAnswer(option)}>
          {option}
        </button>
      ))}
    </div>
  </div>
);

export default Question;
