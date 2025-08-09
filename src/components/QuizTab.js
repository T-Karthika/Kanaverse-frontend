import React, { useState, useEffect } from "react";

const QuizTab = () => {
  const [type, setType] = useState("kana_basic");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState("normal"); 
  const [timer, setTimer] = useState(30);
  const [answers, setAnswers] = useState([]); 

  useEffect(() => {
    loadQuestions(type);
  }, [type]);

  useEffect(() => {
    if (mode === "timed" && !showResult && questions.length > 0) {
      const countdown = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1) {
            clearInterval(countdown);
            handleSelect(null); 
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(countdown);
    }
  }, [timer, mode, showResult, questions, current]);

  const loadQuestions = (quizType) => {
    setLoading(true);
    fetch(`http://localhost:5000/api/quiz/${quizType}`)
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        setCurrent(0);
        setScore(0);
        setSelected(null);
        setShowResult(false);
        setTimer(30);
        setAnswers([]); 
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const handleSelect = (choice) => {
    const correctAnswer = questions[current].answer;
    setSelected(choice);

    if (choice === correctAnswer) {
      setScore((prev) => prev + 1);
    }

    setAnswers((prev) => [
      ...prev,
      {
        question: questions[current].question,
        selected: choice,
        correct: correctAnswer,
        options: questions[current].options,
      },
    ]);

    if (mode === "sudden" && choice !== correctAnswer) {
      setShowResult(true);
      return;
    }

    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent((prev) => prev + 1);
        setSelected(null);
        setTimer(30);
      } else {
        setShowResult(true);
      }
    }, mode === "study" ? 1500 : 800);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial", maxWidth: "700px", margin: "auto" }}>
      <h2>日本語クイズ（JLPT練習）</h2>

      <div style={{ marginBottom: "1rem" }}>
        <label>Quiz Type: </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ marginRight: "1rem", padding: "0.3rem" }}
        >
          <option value="kana_basic">Hiragana (Basic)</option>
          <option value="kanji_n5">Kanji (N5)</option>
          <option value="verbs_n5">Verbs (N5)</option>
          <option value="phrases">Phrases</option>
          <option value="mixed">🎯 Mixed Practice</option>
        </select>

        <label>Mode: </label>
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          style={{ padding: "0.3rem" }}
        >
          <option value="normal">Normal</option>
          <option value="timed">Timed</option>
          <option value="sudden">Sudden Death</option>
          <option value="study">Study Mode</option>
        </select>
      </div>

      {loading ? (
        <p>Loading quiz...</p>
      ) : showResult ? (
        <div>
          <h3>{mode === "sudden" ? "❌ Incorrect Answer!" : "✅ Quiz Complete!"}</h3>
          <p>
            Score: <strong>{score} / {questions.length}</strong>
          </p>

          <div style={{ marginTop: "1.5rem" }}>
            <h4>📘 Review Your Answers</h4>
            {answers.map((item, index) => (
              <div
                key={index}
                style={{
                  marginBottom: "1rem",
                  padding: "1rem",
                  border: "1px solid #ccc",
                  borderRadius: "10px",
                  backgroundColor:
                    item.selected === item.correct ? "#e0f7e9" : "#fde2e2",
                }}
              >
                <strong>Q{index + 1}: {item.question}</strong>
                <ul style={{ listStyle: "none", padding: 0, marginTop: "0.5rem" }}>
                  {item.options.map((opt, idx) => (
                    <li
                      key={idx}
                      style={{
                        padding: "6px 10px",
                        marginBottom: "5px",
                        borderRadius: "6px",
                        backgroundColor:
                          opt === item.correct
                            ? "#d4edda"
                            : opt === item.selected
                            ? "#f8d7da"
                            : "#f4f4f4",
                        border:
                          opt === item.correct
                            ? "1px solid #28a745"
                            : opt === item.selected
                            ? "1px solid #dc3545"
                            : "1px solid #ccc",
                      }}
                    >
                      {opt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <button onClick={() => loadQuestions(type)} style={{ marginTop: "1rem" }}>
            🔁 Retry
          </button>
        </div>
      ) : (
        questions.length > 0 && (
          <div>
            <h3>Q{current + 1}: {questions[current].question}</h3>
            {mode === "timed" && (
              <p style={{ color: "crimson" }}>⏱️ {timer} seconds left</p>
            )}
            <ul style={{ listStyle: "none", padding: 0 }}>
              {questions[current].options.map((opt, idx) => (
                <li
                  key={idx}
                  onClick={() => selected === null && handleSelect(opt)}
                  style={{
                    margin: "10px 0",
                    padding: "10px",
                    border: "1px solid #ccc",
                    borderRadius: "10px",
                    background:
                      selected === opt
                        ? opt === questions[current].answer
                          ? "#c8f7c5"
                          : "#f7c5c5"
                        : "#fff",
                    cursor: selected ? "not-allowed" : "pointer",
                    transition: "background 0.3s ease",
                  }}
                >
                  {opt}
                </li>
              ))}
            </ul>
            {mode === "study" && selected && (
              <p style={{ color: "#333" }}>
                Explanation: The correct answer is <strong>{questions[current].answer}</strong>
              </p>
            )}
          </div>
        )
      )}
    </div>
  );
};

export default QuizTab;
