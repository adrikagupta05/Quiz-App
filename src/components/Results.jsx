import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const answers = location.state?.answers || [];

  if (answers.length === 0) {
    return (
      <div style={{ padding: 20 }}>
        <p>No results to show. Please take the quiz first.</p>
        <button onClick={() => navigate('/quiz')}>Start Quiz</button>
      </div>
    );
  }

  const score = answers.filter((a) => a.isCorrect).length;

  return (
    <div className="container">
    <h2>You scored {score} / {answers.length}</h2>
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {answers.map(({ question, options, selectedIndex, correctIndex, isCorrect }, idx) => (
        <li key={idx} style={{ marginBottom: 20, border: '1px solid #ccc', padding: 10, borderRadius: 5 }}>
          <p><strong>Q{idx + 1}:</strong> {question}</p>
          <p>Your answer: <span style={{ color: isCorrect ? 'green' : 'red' }}>{options[selectedIndex]}</span></p>
          {!isCorrect && <p>Correct answer: <span style={{ color: 'green' }}>{options[correctIndex]}</span></p>}
        </li>
      ))}
    </ul>
    <button onClick={() => navigate('/quiz')}>Restart Quiz</button>
  </div>
  );
}

export default Results;