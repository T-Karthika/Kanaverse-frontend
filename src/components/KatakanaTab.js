import React, { useEffect, useState } from "react";
import Flashcard from "./Flashcard";

const categories = [
  { key: "basic", label: "Basic" },
  { key: "dakuten", label: "Dakuten" },
  { key: "handakuten", label: "Handakuten" },
  { key: "yoon", label: "Yōon" },
];

const KatakanaTab = () => {
  const [activeCat, setActiveCat] = useState("basic");
  const [kanaList, setKanaList] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/kana/katakana/${activeCat}`)
      .then((res) => res.json())
      .then((data) => {
        const withExtras = data.map((item) => {
          const code = item.kana.charCodeAt(0).toString(16).toUpperCase();
          return {
            ...item,
            strokeUrl: `https://raw.githubusercontent.com/Naereen/animCJK/master/katakana/katakana_${code}.svg`,
          };
        });
        setKanaList(withExtras);
      })
      .catch((err) => {
        console.error("Failed to fetch Katakana:", err);
        setKanaList([]);
      });
  }, [activeCat]);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h2>カタカナ (Katakana) Flashcards</h2>

      <div style={{ marginBottom: "1rem" }}>
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCat(cat.key)}
            style={{
              marginRight: "10px",
              padding: "8px 16px",
              background: activeCat === cat.key ? "#6c63ff" : "#ddd",
              color: activeCat === cat.key ? "white" : "black",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        {kanaList.map((item, idx) => (
          <Flashcard
            key={idx}
            kana={item.kana}
            meaning={item.meaning}
            strokeUrl={item.strokeUrl}
            sound={item.sound}
          />
        ))}
      </div>
    </div>
  );
};

export default KatakanaTab;
