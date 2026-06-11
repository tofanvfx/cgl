import React, { useState } from 'react';
import { categories } from '../data/categories';

export default function Sidebar({ state, setState }) {
  const [expandedPhase, setExpandedPhase] = useState(() => {
    const initialCat = categories.find(c => c.id === state.categoryId);
    return initialCat ? initialCat.phase : null;
  });

  const phases = ["English", "Reasoning", "Maths", "GS/GK"];
  const grouped = {};
  phases.forEach(p => grouped[p] = categories.filter(c => c.phase === p));

  const answerEntries = Object.entries(state.answers);
  const totalAnswered = answerEntries.length;
  const correctAnswers = answerEntries.filter(([key, selected]) => {
    const [categoryId, index] = key.split("-");
    const category = categories.find((item) => item.id === categoryId);
    return category.questions[Number(index)].answer === selected;
  }).length;
  const accuracyRate = totalAnswered === 0 ? 0 : Math.round((correctAnswers / totalAnswered) * 100);

  return (
    <aside className="sidebar" aria-label="Question categories">
      <div className="brand">
        <div className="brand-mark" aria-hidden="true">PQ</div>
        <div>
          <p>Practice</p>
          <strong>Questions</strong>
        </div>
      </div>

      <nav className="category-list" id="categoryList">
        {phases.map((phase, index) => {
          const phaseCats = grouped[phase];
          if (!phaseCats || !phaseCats.length) return null;
          
          const isExpanded = expandedPhase === phase;

          return (
            <div key={phase} className={`phase-group ${isExpanded ? 'expanded' : ''}`}>
              <button 
                className="phase-header" 
                type="button"
                onClick={() => setExpandedPhase(isExpanded ? null : phase)}
              >
                <span>Phase {index + 1}: {phase}</span>
                <span className="chevron" aria-hidden="true">▼</span>
              </button>
              <div className="phase-content">
                {phaseCats.map(category => (
                  <button 
                    key={category.id}
                    className={`category-button ${category.id === state.categoryId ? 'active' : ''}`}
                    type="button"
                    onClick={() => {
                      setState(prev => ({ ...prev, categoryId: category.id, questionIndex: 0 }));
                      setExpandedPhase(category.phase);
                    }}
                  >
                    <span className="category-icon" style={{ background: category.color }}>{category.short}</span>
                    <span className="category-copy">
                      <strong>{category.name}</strong>
                      <span>{category.description}</span>
                    </span>
                    <span className="category-count">{category.questions.length}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </nav>

      <section className="quick-stats" aria-label="Practice summary">
        <div>
          <span id="answeredCount">{totalAnswered}</span>
          <p>Answered</p>
        </div>
        <div>
          <span id="accuracyRate">{accuracyRate}%</span>
          <p>Accuracy</p>
        </div>
      </section>
    </aside>
  );
}
