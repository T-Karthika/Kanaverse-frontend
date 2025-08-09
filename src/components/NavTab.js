import { NavLink, Outlet, useLocation } from "react-router-dom";


const tabs = [
  { key: "hiragana", label: "Hiragana", path: "/hiragana/basic" },
  { key: "katakana", label: "Katakana", path: "/katakana/basic" },
  { key: "n5", label: "Kanji N5", path: "/kanji/n5" },
  { key: "n4", label: "Kanji N4", path: "/kanji/n4" },
  { key: "verbs", label: "Verbs", path: "/verbs/n5" },
  { key: "phrases", label: "Phrases", path: "/phrases/greetings" },
  { key: "practice", label: "Practice", path: "/practice/kana" },
  { key: "quiz", label: "Quiz", path: "/quiz/kana" },
{ key: "kana-clicker", label: "Game", path: "/kana-clicker" }





];

const NavTab = () => {
  const location = useLocation();

  return (
    <div style={{ fontFamily: "Arial" }}>
      <nav
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          padding: "1rem",
          background: "#222",
        }}
      >
        {tabs.map((tab) => (
          <NavLink
            key={tab.key}
            to={tab.path}
            style={({ isActive }) => ({
              margin: "6px",
              padding: "10px 18px",
              background: isActive ? "#2db789ff" : "#ccc",
              color: isActive ? "white" : "black",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              textDecoration: "none",
              transition: "0.2s ease",
            })}
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: "2rem" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default NavTab;
