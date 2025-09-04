import React from 'react';
function Question({ question, selectedAnswer, onSelect }) {
    return (
        <div>
          <h2>{question.question}</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {question.options.map((option, idx) => (
              <li key={idx} style={{ marginBottom: 12 }}>
                <label style={{ cursor: 'pointer', userSelect: 'none' }}>
                  <input
                    type="radio"
                    name="answer"
                    value={idx}
                    checked={selectedAnswer === idx}
                    onChange={() => onSelect(idx)}
                  />
                  {option}
                </label>
              </li>
            ))}
          </ul>
        </div>
      );
}
export default Question;