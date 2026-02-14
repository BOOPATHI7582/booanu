import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [step, setStep] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({
    top: "65%",
    left: "55%",
  });

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 2000),
      setTimeout(() => setStep(2), 4000),
      setTimeout(() => setStep(3), 6500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const moveNoButton = () => {
    const randomX = Math.random() * (window.innerWidth - 120);
    const randomY = Math.random() * (window.innerHeight - 60);

    setNoPosition({
      top: `${randomY}px`,
      left: `${randomX}px`,
    });
  };

  return (
    <div className="container">
      {step === 0 && <h1 className="title pulse">Welcome 💖</h1>}

      {step === 1 && <h1 className="title bounce">Hey Anusuya 😍</h1>}

      {step === 2 && (
        <h2 className="subtitle pulse">
          I Have Something Important To Ask You...
        </h2>
      )}

      {step === 3 && !accepted && (
        <>
          <h2 className="question bounce">
            Will You MARRY ME? 💍❤️
          </h2>

          <button
            onClick={() => setAccepted(true)}
            className="yes-btn"
          >
            Yes 💖
          </button>

          <button
            onClick={moveNoButton}
            onTouchStart={moveNoButton}
            style={{
              position: "fixed",
              top: noPosition.top,
              left: noPosition.left,
            }}
            className="no-btn"
          >
            No 😜
          </button>
        </>
      )}

      {accepted && (
        <div className="final">
          <h1>Yaaaayyyyy 😍💖</h1>
          <h2>I Love You So Much Anusuya ❤️💍</h2>
          <p>You Are My Forever Person 💕✨</p>
        </div>
      )}
    </div>
  );
}
