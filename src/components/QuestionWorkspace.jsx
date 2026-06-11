import React from 'react';
import { categories } from '../data/categories';

export default function QuestionWorkspace({ state, setState }) {
  const category = categories.find((item) => item.id === state.categoryId);
  const question = category.questions[state.questionIndex];
  const answerKey = `${category.id}-${state.questionIndex}`;
  const selectedAnswer = state.answers[answerKey];
  const progress = ((state.questionIndex + 1) / category.questions.length) * 100;

  const handleOptionClick = (index) => {
    setState(prev => ({
      ...prev,
      answers: {
        ...prev.answers,
        [answerKey]: index
      }
    }));
  };

  const handlePrevious = () => {
    setState(prev => ({
      ...prev,
      questionIndex: Math.max(0, prev.questionIndex - 1)
    }));
  };

  const handleNext = () => {
    if (state.questionIndex === category.questions.length - 1) {
      const currentIndex = categories.findIndex((item) => item.id === state.categoryId);
      const nextCategory = categories[(currentIndex + 1) % categories.length];
      setState(prev => ({
        ...prev,
        categoryId: nextCategory.id,
        questionIndex: 0
      }));
    } else {
      setState(prev => ({
        ...prev,
        questionIndex: prev.questionIndex + 1
      }));
    }
  };

  return (
    <section className="question-workspace" aria-live="polite">
      <div className="question-meta">
        <span>Question {state.questionIndex + 1} of {category.questions.length}</span>
        <span>{question.level}</span>
      </div>

      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <article className="question-card">
        <div className="question-icon" aria-hidden="true" style={{ background: category.color }}>
          {category.short}
        </div>
        <div className="question-content">
          <p className="question-category">{category.name}</p>
          <h2>{question.text}</h2>
          <div className="options-grid">
            {question.options.map((option, index) => {
              let resultClass = "";
              if (selectedAnswer !== undefined) {
                if (index === question.answer) resultClass = " correct";
                if (index === selectedAnswer && index !== question.answer) resultClass = " incorrect";
              }

              return (
                <button 
                  key={index}
                  className={`option-button${resultClass}`} 
                  type="button"
                  onClick={() => handleOptionClick(index)}
                >
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>
          <p className="feedback">
            {selectedAnswer === undefined 
              ? "Choose an answer to check your response."
              : selectedAnswer === question.answer
                ? `Correct. ${question.explanation}`
                : `Not quite. ${question.explanation}`
            }
          </p>
        </div>
      </article>

      <div className="action-row">
        <button 
          className="secondary-button" 
          type="button"
          onClick={handlePrevious}
          disabled={state.questionIndex === 0}
        >
          <span aria-hidden="true">&lt;</span>
          Previous
        </button>
        <button 
          className="primary-button" 
          type="button"
          onClick={handleNext}
        >
          {state.questionIndex === category.questions.length - 1 ? "Finish" : "Next >"}
        </button>
      </div>
    </section>
  );
}
