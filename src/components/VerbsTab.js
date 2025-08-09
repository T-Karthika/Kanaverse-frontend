import React, { useEffect, useState } from "react";
import { FaVolumeUp } from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";

const categories = [
  { key: "basic", label: "Basic" },
  { key: "jlpt_n5", label: "JLPT N5" },
  { key: "jlpt_n4", label: "JLPT N4" },
];

const VerbsTab = () => {
  const [activeCategory, setActiveCategory] = useState("basic");
  const [verbs, setVerbs] = useState([]);
  const [flippedCards, setFlippedCards] = useState({});
  const [conjugations, setConjugations] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/verbs/${activeCategory}`)
      .then((res) => res.json())
      .then((data) => setVerbs(data))
      .catch((err) => console.error("Failed to load verbs:", err));

    if (conjugations.length === 0) {
      fetch("http://localhost:5000/api/verbs/conjugations")
        .then((res) => res.json())
        .then((data) => setConjugations(data))
        .catch((err) => console.error("Failed to load conjugations:", err));
    }
  }, [activeCategory]);

  const playSound = async (text) => {
    const externalUrl = `https://assets.languagepod101.com/dictionary/japanese/audiomp3.php?kana=${text}&kanji=`;
    const fallbackUrl = `http://localhost:5000/api/tts/${text}`;
    try {
      const res = await axios.head(externalUrl);
      const size = parseInt(res.headers["content-length"]);
      const audio = new Audio(size < 5000 ? fallbackUrl : externalUrl);
      await audio.play();
    } catch {
      new Audio(fallbackUrl).play();
    }
  };

  const toggleFlip = (index) => {
    setFlippedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h2>動詞 (Japanese Verbs)</h2>

      {/* Tabs */}
      <div style={{ marginBottom: "1rem" }}>
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            style={{
              marginRight: "10px",
              padding: "8px 16px",
              background: activeCategory === cat.key ? "#6c63ff" : "#ddd",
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

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginBottom: "3rem" }}>
        {verbs.map((verb, index) => (
          <motion.div
            key={index}
            onClick={() => {
              toggleFlip(index);
              playSound(verb.base); // use kana always!
            }}
            style={{
              width: "min(250px, 80vw)",
              height: "min(250px, 80vw)",
              perspective: 1000,
              cursor: "pointer",
            }}
          >
            <motion.div
              animate={{ rotateY: flippedCards[index] ? 180 : 0 }}
              transition={{ duration: 0.6 }}
              style={{
                width: "100%",
                height: "100%",
                position: "relative",
                transformStyle: "preserve-3d",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  backfaceVisibility: "hidden",
                  background: "#fff",
                  border: "2px solid #ddd",
                  borderRadius: "20px",
                  boxShadow: "0 10px 20px  #cf5eade8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "clamp(2rem, 6vw, 2.5rem)",
                }}
              >
                {verb.base}
              </div>

              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  backfaceVisibility: "hidden",
                  background: "#fff",
                  border: "2px solid #ddd",
                  borderRadius: "20px",
                  boxShadow: "0 10px 20px  #cf5eade8",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "clamp(1rem, 3vw, 1.2rem)",
                  transform: "rotateY(180deg)",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                <p><strong>Romaji:</strong> {verb.romaji || verb.romaji_base}</p>
                <p><strong>Meaning:</strong> {verb.meaning}</p>
                <p><strong>Group:</strong> {verb.group || verb.type}</p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <h2>活用表 (Conjugation Table)</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={th}>Base</th>
            <th style={th}>Romaji</th>
            <th style={th}>Type</th>
            <th style={th}>Present</th>
            <th style={th}>Past</th>
            <th style={th}>Negative</th>
            <th style={th}>Te-form</th>
            <th style={th}>Polite</th>
          </tr>
        </thead>
        <tbody>
  {conjugations.map((v, i) => (
    <tr key={i}>
      <td style={td}>
        {v.base}
        <FaVolumeUp
          style={{ marginLeft: "8px", cursor: "pointer", color: "#6c63ff" }}
          onClick={() => playSound(v.base)}
          title="Play Sound"
        />
      </td>
      <td style={td}>{v.romaji_base}</td>
      <td style={td}>{v.type}</td>
      <td style={td}>{v.plain_present}</td>
      <td style={td}>{v.plain_past}</td>
      <td style={td}>{v.negative}</td>
      <td style={td}>{v.te_form}</td>
      <td style={td}>{v.polite}</td>
    </tr>
  ))}
</tbody>

      </table>
    </div>
  );
};

const tableStyle = {
  borderCollapse: "collapse",
  width: "100%",
  background: "#fff",
  borderRadius: "10px",
  overflow: "hidden",
  boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
};

const th = {
  padding: "12px",
  background: "#6c63ff",
  color: "white",
  textAlign: "center",
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #eee",
  textAlign: "center",
};

export default VerbsTab;
