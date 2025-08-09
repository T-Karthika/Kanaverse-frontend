import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const PhrasesTab = () => {
  const [phrases, setPhrases] = useState([]);
  const [type, setType] = useState("greetings");
  const [flippedIndex, setFlippedIndex] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/phrases/${type}`)
      .then((res) => res.json())
      .then((data) => setPhrases(data));
  }, [type]);

  const speak = (text) => new Audio(`http://localhost:5000/api/tts/${text}`).play();

  return (
    <div style={{ padding: "2rem" }}>
      <h2>🗣️ Phrases Practice</h2>

      {/* category selector */}
      <div style={{ marginBottom: "1rem" }}>
        <label>Category:&nbsp;</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="greetings">Greetings</option>
          <option value="daily_use">Daily Use</option>
          <option value="classroom">Classroom</option>
        </select>
      </div>

      {/* grid of flashcards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2.5rem",
          paddingBottom: "3rem",
        }}
      >
        {phrases.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03 }}
            style={{ perspective: 1000, cursor: "pointer" }}
            onClick={() => {
              speak(p.kana);
              setFlippedIndex(flippedIndex === i ? null : i);
            }}
          >
            <motion.div
              animate={{ rotateY: flippedIndex === i ? 180 : 0 }}
              transition={{ duration: 0.5 }}
              style={{
                width: "100%",
                height: "260px",               
                background: "#fffeffbc",
                borderRadius: 18,
                padding: "1.5rem",
                transformStyle: "preserve-3d",
                boxShadow: "0 6px 16px  #cf5eade8",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backfaceVisibility: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.8rem",
                  fontWeight: 600,
                  padding: "0 1rem",
                  textAlign: "center",
                  overflowWrap: "break-word",
                  wordBreak: "break-word",
                  lineHeight: 1.4,
                }}
              >
                {p.kana}
              </div>

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: "rotateY(180deg)",
                  backfaceVisibility: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.1rem",
                  padding: "0 1rem",
                  lineHeight: 1.5,
                  overflowWrap: "break-word",
                  wordBreak: "break-word",
                  whiteSpace: "pre-wrap",
                }}
              >
                <p style={{ margin: 4 }}>
                  <strong>Romaji:</strong><br />{p.romaji}
                </p>
                <p style={{ margin: 4 }}>
                  <strong>Meaning:</strong><br />{p.meaning}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PhrasesTab;
