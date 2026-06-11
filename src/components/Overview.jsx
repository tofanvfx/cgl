import React from 'react';
import { categories } from '../data/categories';

export default function Overview() {
  const phases = ["English", "Reasoning", "Maths", "GS/GK"];
  const colors = ["#1f7a8c", "#6f5cc2", "#d97904", "#2f9e44"];

  return (
    <section className="category-overview" aria-label="Category overview">
      {phases.map((phase, i) => {
        const count = categories.filter(c => c.phase === phase).reduce((acc, c) => acc + c.questions.length, 0);
        return (
          <div key={phase} className="overview-tile">
            <span style={{ background: colors[i] }}>P{i + 1}</span>
            <strong>{phase}</strong>
            <p>{count} questions ready</p>
          </div>
        );
      })}
    </section>
  );
}
