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

  // Move No Button Anywhere on Screen
  const moveNoButton = () => {
    const randomX = Math.random() * (window.innerWidth - 120);
    const randomY = Math.random() * (window.innerHeight - 60);

    setNoPosition({
      top: `${randomY}px`,
      left: `${randomX}px`,
    });
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-r from-rose-500 via-pink-500 to-red-400 text-white text-center px-6 overflow-hidden">

      {step === 0 && (
        <h1 className="text-5xl font-bold animate-pulse">
          Welcome 💖
        </h1>
      )}

      {step === 1 && (
        <h1 className="text-5xl font-bold animate-bounce">
          Hey Anusuya 😍
        </h1>
      )}

      {step === 2 && (
        <h2 className="text-3xl md:text-4xl font-semibold animate-pulse">
          I Have Something Important To Ask You...
        </h2>
      )}

      {step === 3 && !accepted && (
        <>
          <h2 className="text-3xl md:text-5xl font-bold animate-bounce mt-6">
            Will You MARRY ME? 💍❤️
          </h2>

          {/* YES BUTTON */}
          <button
            onClick={() => setAccepted(true)}
            className="mt-8 bg-white text-pink-600 font-bold px-8 py-4 rounded-full shadow-xl hover:scale-110 transition text-xl"
          >
            Yes 💖
          </button>

          {/* MOVING NO BUTTON */}
          <button
            onClick={moveNoButton}
            onTouchStart={moveNoButton}
            style={{
              position: "fixed",
              top: noPosition.top,
              left: noPosition.left,
            }}
            className="bg-black text-white font-bold px-8 py-4 rounded-full shadow-xl transition-all duration-300 text-xl z-50"
          >
            No 😜
          </button>
        </>
      )}

      {accepted && (
        <div className="text-center space-y-6 animate-pulse">
          <h1 className="text-4xl md:text-6xl font-bold">
            Yaaaayyyyy 😍💖
          </h1>
          <h2 className="text-3xl">
            I Love You So Much Anusuya And I Will Marry You❤️💍
          </h2>
          <p className="text-xl">
            You Are My Forever Person 💕✨
          </p>
        </div>
      )}
    </div>
  );
}
