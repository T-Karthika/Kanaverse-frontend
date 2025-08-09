import React, { useEffect, useState } from "react";

const PracticeTab = () => {
  const [level, setLevel] = useState("level1");
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/api/practice/${level}`)
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) {
          console.warn("Received invalid data:", data);
          setQuestions([]);
        } else {
          setQuestions(data);
          setIndex(0);
          setSelected(null);
          setShowAnswer(false);
        }
      })
      .catch((err) => {
        console.error("Failed to load questions:", err);
        setQuestions([]);
      });
  }, [level]);

  const handleChoice = (choice) => {
    setSelected(choice);
    setShowAnswer(true);
  };

  const nextQuestion = () => {
    setSelected(null);
    setShowAnswer(false);
    setIndex((prev) => (prev + 1) % questions.length);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h2>🎯 Practice Mode</h2>

      <div style={{ marginBottom: "1rem" }}>
        <label style={{ marginRight: "10px" }}>Select Level:</label>
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="level1">Level 1</option>
          <option value="level2">Level 2</option>
          <option value="level3">Level 3</option>
          <option value="n5quiz">JLPT N5 Quiz</option>
          <option value="n4quiz">JLPT N4 Quiz</option>
        </select>
      </div>

      {questions.length > 0 ? (
        <div style={{ maxWidth: "600px", marginTop: "2rem" }}>
          <h3>Q{index + 1}: {questions[index].question}</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {(questions[index].options || []).map((opt, i) => (
              <li
                key={i}
                onClick={() => handleChoice(opt)}
                style={{
                  margin: "10px 0",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  backgroundColor: showAnswer
                    ? opt === questions[index].answer
                      ? "#d4edda" 
                      : opt === selected
                      ? "#f8d7da"
                      : "#fff"
                    : "#fff",
                  cursor: showAnswer ? "default" : "pointer",
                  pointerEvents: showAnswer ? "none" : "auto",
                }}
              >
                {opt}
              </li>
            ))}
          </ul>

          {showAnswer && (
            <button
              onClick={nextQuestion}
              style={{
                marginTop: "1rem",
                padding: "10px 16px",
                background: "#3498db",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Next ➡️
            </button>
          )}
        </div>
      ) : (
        <p style={{ marginTop: "2rem", color: "#888" }}>
          {questions.length === 0 ? "No questions found." : "Loading..."}
        </p>
      )}
    </div>
  );
};

export default PracticeTab;
