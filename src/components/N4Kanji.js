import React, { useState, useEffect } from "react";
import Flashcard from "./Flashcard";

const categories = [
  { key: "basics", label: "Basics" },
  { key: "numbers_time", label: "Numbers & Time" },
  { key: "directions", label: "Directions" },
  { key: "nature", label: "Nature" },
  { key: "actions", label: "Actions" },
  { key: "places", label: "Places" },
];

const N4Kanji = () => {
  const [activeCategory, setActiveCategory] = useState("basics");
  const [kanjiList, setKanjiList] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/kanji/n4/${activeCategory}`)
      .then((res) => res.json())
      .then((data) => setKanjiList(data));
  }, [activeCategory]);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h2>📘 JLPT N4 Kanji</h2>

      <div style={{ marginBottom: "1rem" }}>
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            style={{
              marginRight: "10px",
              padding: "8px 16px",
              background: activeCategory === cat.key ? "#2b83f6" : "#ddd",
              color: activeCategory === cat.key ? "white" : "black",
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
        {kanjiList.map((item, idx) => (
          <Flashcard
            key={idx}
            kana={item.kanji}
            meaning={item.meaning}
            strokeUrl={null}
            sound={item.sound}
            onyomi={item.onyomi}
            kunyomi={item.kunyomi}
            examples={item.examples}
          />
        ))}
      </div>
    </div>
  );
};

export default N4Kanji;
