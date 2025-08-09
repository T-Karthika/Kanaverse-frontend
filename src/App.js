import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HiraganaTab from "./components/HiraganaTab";
import KatakanaTab from "./components/KatakanaTab";
import N5Kanji from "./components/N5Kanji";
import N4Kanji from "./components/N4Kanji";
import VerbsTab from "./components/VerbsTab";
import PhrasesTab from "./components/PhrasesTab";
import PracticeTab from "./components/PracticeTab";
import QuizTab from "./components/QuizTab";
import WelcomePage from "./components/WelcomePage";
import KanaClickerGame from "./components/KanaClickerGame";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />

          <Route path="hiragana/:category" element={<HiraganaTab />} />
          <Route path="katakana/:category" element={<KatakanaTab />} />
          <Route path="kanji/n5" element={<N5Kanji />} />
          <Route path="kanji/n4" element={<N4Kanji />} />
          <Route path="verbs/:level" element={<VerbsTab />} />
          <Route path="phrases/:type" element={<PhrasesTab />} />
          <Route path="practice/:type" element={<PracticeTab />} />
          <Route path="quiz/:type" element={<QuizTab />} />
       <Route path="/kana-clicker" element={<KanaClickerGame />} />



   
      </Routes>
    </Router>
  );
}

export default App;
