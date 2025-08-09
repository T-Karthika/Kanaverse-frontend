import React from 'react';
import Lottie from 'lottie-react';
import NavTab from './NavTab';


const WelcomePage = () => {
  return (
    <div style={{ position: 'relative', height: '100vh', backgroundColor:'#fdf2f8', overflow: 'hidden' }}>
      
      <div style={{ position: 'absolute', top: 0, width: '100%', zIndex: 2 }}>
        <NavTab />
      </div>

      <Lottie 
        path="/SakuraFall.json"  
        loop={true} 
        autoplay 
        style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 0 }} 
      />

      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        color: 'black',
        fontSize: '2rem',
        textAlign: 'center',
        fontFamily: 'serif',
        zIndex: 1
      }}>
        🌸 Welcome to KanaVerse 🌸<br />
        <span style={{ fontSize: '1.2rem', opacity: 0.8 }}>
          Learn Hiragana, Katakana, and Kanji the beautiful way.
        </span>
      </div>
    </div>
  );
};

export default WelcomePage;

