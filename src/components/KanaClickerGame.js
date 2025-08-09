import React, { useState, useEffect } from "react";
import axios from "axios";
import "./KanaClickerGame.css";

const STREAK_THRESHOLD = 3;
const MAX_QUESTIONS = 10;

const KanaClickerGame = () => {
  const [question, setQuestion] = useState(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showNinja, setShowNinja] = useState(false);
  const [questionsPlayed, setQuestionsPlayed] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const fetchQuestion = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/mini-games/kana-tile?set=hiragana_basic"
    );
    setQuestion(res.data);
  };

  // Fetch first question
  useEffect(() => {
    fetchQuestion();
  }, []);

  // Fetch next question only when count changes
  useEffect(() => {
    if (!gameOver && questionsPlayed > 0 && questionsPlayed < MAX_QUESTIONS) {
      fetchQuestion();
    }
  }, [questionsPlayed, gameOver]);

  const handleClick = (option) => {
    if (!question || gameOver) return;

    const correct = option === question.correct;
    if (correct) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
      if (streak + 1 === STREAK_THRESHOLD) {
        setShowNinja(true);
        setTimeout(() => setShowNinja(false), 3000);
      }
    } else {
      setMissed((m) => m + 1);
      setStreak(0);
    }

    setQuestionsPlayed((q) => {
      const next = q + 1;
      if (next >= MAX_QUESTIONS) {
        setGameOver(true);
      }
      return next;
    });
  };

  const getResultEmoji = () => {
    if (score === MAX_QUESTIONS) return "🏆 Perfect!";
    if (score >= 8) return "🔥 Great Job!";
    if (score >= 5) return "😊 Good Effort!";
    return "😅 Keep Practicing!";
  };

  return (
    <div className="kana-clicker-game">
      <h1>Kana Clicker Game</h1>

      {showNinja && (
        <div className="ninja-popup">
          <img src="/animations/ninja.gif" alt="Congrats Ninja!" />
          <p>Ninja Streak! 🥷</p>
        </div>
      )}

      {gameOver ? (
        <div className="results">
          <h2>Game Over 🎮</h2>
          <p>Score: {score} / {MAX_QUESTIONS}</p>
          <h3>{getResultEmoji()}</h3>
          <button onClick={() => window.location.reload()}>
            Play Again 🔄
          </button>
        </div>
      ) : (
        question && (
          <>
            <p className="romaji">Tap: {question.romaji}</p>
            <div className="options">
              {question.options.map((opt, idx) => (
                <button key={idx} onClick={() => handleClick(opt)}>
                  {opt}
                </button>
              ))}
            </div>
            <p>
              Score: {score} | Missed: {missed} | Question: {questionsPlayed + 1} / {MAX_QUESTIONS}
            </p>
          </>
        )
      )}
    </div>
  );
};

export default KanaClickerGame;
