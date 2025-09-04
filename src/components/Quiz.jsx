import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Question from './Question';
import Progress from './Progress';
function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeLeft, setTimeLeft] = useState(10);
  const [isLocked, setIsLocked] = useState(false);
  const navigate = useNavigate();

  // To keep track of timer interval ID for cleanup
  const timerRef = useRef(null);

  useEffect(() => {
    fetch('/questions.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load questions');
        return res.json();
      })
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Reset timer and lock state when question changes
  useEffect(() => {
    setTimeLeft(10);
    setIsLocked(false);
  }, [currentIndex]);

  // Timer countdown effect
  useEffect(() => {
    if (loading || error || questions.length === 0) return;
    if (isLocked) {
      // If locked, stop timer
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    if (timeLeft === 0) {
        if (!answers[currentIndex]) {
            const currentQuestion = questions[currentIndex];
            setAnswers((prev) => {
              const newAnswers = [...prev];
              newAnswers[currentIndex] = {
                questionId: currentQuestion.id,
                selectedIndex: null,
                isCorrect: false,
                question: currentQuestion.question,
                options: currentQuestion.options,
                correctIndex: currentQuestion.correctIndex,
              };
              return newAnswers;
            });
          }
          setIsLocked(true);
          // Move to next question after short delay (e.g., 1 second)
          setTimeout(() => {
            if (currentIndex + 1 < questions.length) {
              setCurrentIndex(currentIndex + 1);
            } else {
              navigate('/results', { state: { answers } });
            }
          }, 1000);
          return;
      }

      // Start or continue countdown
      if (!timerRef.current) {
        timerRef.current = setInterval(() => {
          setTimeLeft((prev) => prev - 1);
        }, 1000);
      }

      // Cleanup on unmount or when dependencies change
    return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      };
    }, [timeLeft, isLocked, loading, error, questions.length]);
    const handleAnswer = (selectedIndex) => {
      if (isLocked) return; // prevent changing answer after lock
      const currentQuestion = questions[currentIndex];
      const isCorrect = selectedIndex === currentQuestion.correctIndex;
      setAnswers((prev) => {
        const newAnswers = [...prev];
        newAnswers[currentIndex] = {
          questionId: currentQuestion.id,
          selectedIndex,
          isCorrect,
          question: currentQuestion.question,
          options: currentQuestion.options,
          correctIndex: currentQuestion.correctIndex,
        };
        return newAnswers;
      });
      setIsLocked(true); // lock answer after selection
    };
    const handleNext = () => {
        if (!answers[currentIndex]) {
          alert('Please select an answer before proceeding.');
          return;
        }
        if (currentIndex + 1 < questions.length) {
          setCurrentIndex(currentIndex + 1);
        } else {
          navigate('/results', { state: { answers } });
        }
      };
      const handlePrevious = () => {
        if (currentIndex > 0) {
          setCurrentIndex(currentIndex - 1);
        }
      };
      if (loading) return <p>Loading questions...</p>;
  if (error) return <p>Error: {error}</p>;
  if (questions.length === 0) return <p>No questions available.</p>;
  return (
    <div className="container">
      <Progress current={currentIndex + 1} total={questions.length} />
      <div style={{ marginBottom: 10 }}>
        Time left: <strong>{timeLeft} seconds</strong>
      </div>
      <Question
        question={questions[currentIndex]}
        selectedAnswer={answers[currentIndex]?.selectedIndex ?? null}
        onSelect={handleAnswer}
        disabled={isLocked}
      />
      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={handlePrevious} disabled={currentIndex === 0}>
          Previous
        </button>
        <button onClick={handleNext}>
          {currentIndex + 1 === questions.length ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
}
export default Quiz;