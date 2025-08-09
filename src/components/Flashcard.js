import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function Flashcard({ kana, meaning, strokeUrl, sound, size = "normal" }) {
  const [flipped, setFlipped] = useState(false);

  const playSound = async () => {
    const externalUrl = `https://assets.languagepod101.com/dictionary/japanese/audiomp3.php?kana=${sound}&kanji=`;
    const fallbackUrl = `http://localhost:5000/api/tts/${sound}`;

    try {
      const response = await axios.head(externalUrl);
      const size = parseInt(response.headers["content-length"]);
      const audioSrc = size < 5000 ? fallbackUrl : externalUrl;
      new Audio(audioSrc).play();
    } catch (err) {
      console.warn("External audio not available. Using fallback.");
      new Audio(fallbackUrl).play();
    }
  };

  const cardSize = size === "large" ? 320 : 250;
  const frontFont = size === "large" ? "clamp(2.2rem, 6vw, 2.8rem)" : "clamp(2rem, 6vw, 2.5rem)";
  const backFont = size === "large" ? "clamp(1.2rem, 3vw, 1.4rem)" : "clamp(1rem, 3vw, 1.2rem)";

  return (
    <motion.div
      onClick={() => {
        setFlipped(!flipped);
        playSound();
      }}
      role="button"
      aria-label="Flashcard - tap to flip and hear sound"
      tabIndex={0}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      style={{
        width: `min(${cardSize}px, 85vw)`,
        height: `min(${cardSize}px, 85vw)`,
        margin: "20px",
        perspective: 1000,
        cursor: "pointer",
        outline: "none",
      }}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="neon-glow"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            background: "#fff",
            border: "2px solid #ddd",
            borderRadius: "20px",
            boxShadow: "0 10px 20px rgba(203, 105, 170, 0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: frontFont,
            padding: "10px",
            textAlign: "center",
          }}
        >
          {kana}
        </div>

        <div
          className="neon-glow"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            background: "#fff",
            border: "2px solid #ddd",
            borderRadius: "20px",
            boxShadow: "0 10px 20px #cf5eade8",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontSize: backFont,
            transform: "rotateY(180deg)",
            padding: "12px",
            textAlign: "center",
          }}
        >
          <p>{meaning}</p>
          {strokeUrl ? (
            <object
              type="image/svg+xml"
              data={strokeUrl}
              width="120"
              height="120"
              aria-label="Stroke order"
            />
          ) : (
            <p style={{ fontSize: "0.9rem", color: "#888" }}></p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
