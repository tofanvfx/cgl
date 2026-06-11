import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import QuestionWorkspace from './components/QuestionWorkspace';
import { categories } from './data/categories';
import './index.css';

function App() {
  const [state, setState] = useState({
    categoryId: categories[0].id,
    questionIndex: 0,
    answers: {},
  });

  const category = categories.find((item) => item.id === state.categoryId);

  const handleReset = () => {
    setState({
      categoryId: categories[0].id,
      questionIndex: 0,
      answers: {},
    });
  };

  return (
    <main className="app-shell">
      <Sidebar state={state} setState={setState} />

      <section className="practice-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Daily practice set</p>
            <h1>{category.name} Practice Questions</h1>
          </div>
          <button 
            className="ghost-button" 
            type="button" 
            title="Reset progress"
            onClick={handleReset}
          >
            Reset
          </button>
        </header>

        <Overview />

        <QuestionWorkspace state={state} setState={setState} />
      </section>
    </main>
  );
}

export default App;
