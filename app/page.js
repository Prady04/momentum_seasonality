'use client';
import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

const ShoeHopsGame = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [levels, setLevels] = useState([]);

  const levelTemplates = [
    {
      title: "Party Time!",
      minKids: 2,
      maxKids: 5,
      item: "shoes",
      bg: "bg-pink-100",
      emoji: "🎉",
      decoration: "🎈"
    },
    {
      title: "Beach Day!",
      minKids: 4,
      maxKids: 7,
      item: "flip-flops",
      bg: "bg-yellow-100",
      emoji: "🏖️",
      decoration: "🐚"
    },
    {
      title: "Soccer Team!",
      minKids: 5,
      maxKids: 8,
      item: "shoes",
      bg: "bg-green-100",
      emoji: "⚽",
      decoration: "🏆"
    },
    {
      title: "Dance Class!",
      minKids: 3,
      maxKids: 6,
      item: "shoes",
      bg: "bg-purple-100",
      emoji: "💃",
      decoration: "🎵"
    },
    {
      title: "Rainy Day!",
      minKids: 4,
      maxKids: 8,
      item: "boots",
      bg: "bg-blue-100",
      emoji: "🌧️",
      decoration: "☔"
    },
    {
      title: "Winter Sledding!",
      minKids: 3,
      maxKids: 7,
      item: "boots",
      bg: "bg-cyan-100",
      emoji: "⛷️",
      decoration: "❄️"
    },
    {
      title: "School Day!",
      minKids: 6,
      maxKids: 10,
      item: "shoes",
      bg: "bg-orange-100",
      emoji: "🎒",
      decoration: "📚"
    },
    {
      title: "Camping Trip!",
      minKids: 7,
      maxKids: 11,
      item: "boots",
      bg: "bg-green-200",
      emoji: "🏕️",
      decoration: "🔥"
    },
    {
      title: "Ice Skating!",
      minKids: 8,
      maxKids: 12,
      item: "shoes",
      bg: "bg-blue-200",
      emoji: "⛸️",
      decoration: "❄️"
    },
    {
      title: "Giant Party!",
      minKids: 10,
      maxKids: 15,
      item: "fancy shoes",
      bg: "bg-pink-200",
      emoji: "🎊",
      decoration: "🎆"
    }
  ];

  const generateWrongAnswers = (correctAnswer, usedAnswers) => {
    const wrongAnswers = new Set();
    let attempts = 0;
    const maxAttempts = 100;
    
    // Generate wrong answers that are close but not correct and not used before
    while (wrongAnswers.size < 3 && attempts < maxAttempts) {
      attempts++;
      const offset = Math.floor(Math.random() * 10) - 5; // -5 to +5 for more range
      const wrong = correctAnswer + offset;
      if (wrong > 0 && wrong !== correctAnswer && !wrongAnswers.has(wrong) && !usedAnswers.has(wrong)) {
        wrongAnswers.add(wrong);
      }
    }
    
    // If we couldn't find 3 unique answers, just generate any valid ones
    while (wrongAnswers.size < 3) {
      const wrong = Math.floor(Math.random() * 30) + 1;
      if (wrong !== correctAnswer && !wrongAnswers.has(wrong)) {
        wrongAnswers.add(wrong);
      }
    }
    
    return Array.from(wrongAnswers);
  };

  const generateLevels = () => {
    const usedAnswers = new Set();
    
    return levelTemplates.map(template => {
      const kids = Math.floor(Math.random() * (template.maxKids - template.minKids + 1)) + template.minKids;
      const correctAnswer = kids * 2;
      usedAnswers.add(correctAnswer);
      
      const wrongAnswers = generateWrongAnswers(correctAnswer, usedAnswers);
      wrongAnswers.forEach(ans => usedAnswers.add(ans));
      
      return {
        title: template.title,
        kids: kids,
        item: template.item,
        question: `${kids} kids are going to ${template.title.toLowerCase().replace('!', '')}. Each kid needs 2 ${template.item}. That's 2 hops of ${kids}!`,
        correctAnswer: correctAnswer,
        wrongAnswers: wrongAnswers,
        bg: template.bg,
        emoji: template.emoji,
        decoration: template.decoration
      };
    });
  };

  useEffect(() => {
    const newLevels = generateLevels();
    setLevels(newLevels);
  }, []);

  if (levels.length === 0) {
    return <div className="min-h-screen bg-gradient-to-br from-yellow-200 to-pink-200 flex items-center justify-center">
      <div className="text-4xl">Loading...</div>
    </div>;
  }

  const level = levels[currentLevel];
  const allAnswers = [level.correctAnswer, ...level.wrongAnswers].sort(() => Math.random() - 0.5);

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
    setShowFeedback(true);
    
    if (answer === level.correctAnswer) {
      setScore(score + 1);
      
      setTimeout(() => {
        setShowFeedback(false);
        if (currentLevel < levels.length - 1) {
          setShowCelebration(true);
          setTimeout(() => {
            setShowCelebration(false);
            setCurrentLevel(currentLevel + 1);
            setSelectedAnswer(null);
          }, 2000);
        } else {
          setGameComplete(true);
        }
      }, 1500);
    } else {
      setTimeout(() => {
        if (currentLevel < levels.length - 1) {
          setCurrentLevel(currentLevel + 1);
          setSelectedAnswer(null);
          setShowFeedback(false);
        } else {
          setGameComplete(true);
        }
      }, 2000);
    }
  };

  const restartGame = () => {
    setCurrentLevel(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setShowCelebration(false);
    setGameComplete(false);
    setLevels(generateLevels()); // Generate fresh puzzles
  };

  // Celebration Overlay
  const CelebrationOverlay = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-yellow-300 via-pink-300 to-purple-300 rounded-3xl shadow-2xl p-12 text-center max-w-2xl transform scale-110">
        <div className="text-8xl mb-6">🎉✨🌟</div>
        <h2 className="text-5xl font-bold text-purple-700 mb-4">Fantastic!</h2>
        <p className="text-3xl text-gray-800 font-semibold">Welcome to Level {currentLevel + 2}!</p>
      </div>
    </div>
  );

  if (gameComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 flex items-center justify-center p-8">
        <div className="bg-white rounded-3xl shadow-2xl p-12 text-center max-w-2xl">
          <div className="text-8xl mb-6">🎉🎊🏆</div>
          <h1 className="text-5xl font-bold text-purple-600 mb-6">Amazing Job!</h1>
          <p className="text-3xl text-gray-700 mb-4">You completed all levels!</p>
          <p className="text-4xl font-bold text-green-600 mb-8">Score: {score} out of {levels.length}</p>
          <button
            onClick={restartGame}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-2xl px-12 py-4 rounded-full font-bold hover:scale-110 transition-transform"
          >
            Play Again! 🎮
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${level.bg} flex items-center justify-center p-4`}>
      {showCelebration && <CelebrationOverlay />}
      
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="bg-white rounded-full px-6 py-3 shadow-lg">
              <span className="text-2xl font-bold text-purple-600">Level {currentLevel + 1}/10</span>
            </div>
            <div className="bg-white rounded-full px-6 py-3 shadow-lg">
              <span className="text-2xl font-bold text-green-600">Score: {score}</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-2">{level.title}</h1>
          <div className="text-6xl mb-4">{level.emoji}</div>
        </div>

        {/* Visual representation */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            {[...Array(level.kids)].map((_, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl mb-2">👦</div>
                <div className="flex gap-1">
                  <div className="text-3xl">👟</div>
                  <div className="text-3xl">👟</div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Decorations */}
          <div className="flex justify-center gap-4 text-4xl mb-6">
            {[...Array(6)].map((_, i) => (
              <span key={i}>{level.decoration}</span>
            ))}
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <p className="text-2xl text-gray-700 text-center mb-8 font-medium leading-relaxed">
            {level.question}
          </p>
          
          <p className="text-3xl text-center font-bold text-purple-600 mb-8">
            How many do we need in total?
          </p>

          {/* Answer buttons */}
          <div className="grid grid-cols-2 gap-4">
            {allAnswers.map((answer) => (
              <button
                key={answer}
                onClick={() => !showFeedback && handleAnswer(answer)}
                disabled={showFeedback}
                className={`text-3xl font-bold py-8 rounded-2xl transition-all transform hover:scale-105 ${
                  showFeedback && answer === level.correctAnswer
                    ? 'bg-green-500 text-white'
                    : showFeedback && answer === selectedAnswer
                    ? 'bg-red-500 text-white'
                    : 'bg-gradient-to-r from-blue-400 to-purple-400 text-white hover:from-blue-500 hover:to-purple-500'
                }`}
              >
                {answer}
                {showFeedback && answer === level.correctAnswer && (
                  <CheckCircle className="inline ml-2" size={32} />
                )}
                {showFeedback && answer === selectedAnswer && answer !== level.correctAnswer && (
                  <XCircle className="inline ml-2" size={32} />
                )}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div className="mt-6 text-center">
              {selectedAnswer === level.correctAnswer ? (
                <p className="text-3xl font-bold text-green-600">🎉 Correct! Great job!</p>
              ) : (
                <p className="text-3xl font-bold text-red-600">Try again next time!</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShoeHopsGame;