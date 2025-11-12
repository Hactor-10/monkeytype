import React, { useState, useEffect, useRef, useCallback } from 'react';
import { RotateCcw } from 'lucide-react';
import { generateWords } from '../data/words';
import TestResult from './TestResult';
import { Button } from './ui/button';

const TypingTest = () => {
  const [timeMode, setTimeMode] = useState(30);
  const [words, setWords] = useState([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [typedChars, setTypedChars] = useState([]);
  const [isTestActive, setIsTestActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [startTime, setStartTime] = useState(null);
  const [testComplete, setTestComplete] = useState(false);
  const [stats, setStats] = useState(null);
  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const wordsContainerRef = useRef(null);

  useEffect(() => {
    resetTest();
  }, [timeMode]);

  useEffect(() => {
    if (isTestActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            finishTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isTestActive, timeLeft]);

  const resetTest = useCallback(() => {
    const newWords = generateWords(200);
    setWords(newWords);
    setCurrentWordIndex(0);
    setCurrentCharIndex(0);
    setUserInput('');
    setTypedChars([]);
    setIsTestActive(false);
    setTimeLeft(timeMode);
    setStartTime(null);
    setTestComplete(false);
    setStats(null);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [timeMode]);

  const finishTest = () => {
    setIsTestActive(false);
    clearInterval(timerRef.current);
    calculateStats();
    setTestComplete(true);
  };

  const calculateStats = () => {
    const correctChars = typedChars.filter((c) => c.correct).length;
    const incorrectChars = typedChars.filter((c) => !c.correct).length;
    const totalChars = correctChars + incorrectChars;
    const accuracy = totalChars > 0 ? ((correctChars / totalChars) * 100).toFixed(2) : 0;
    const timeElapsed = (timeMode - timeLeft) || 1;
    const wpm = Math.round((correctChars / 5) / (timeElapsed / 60));
    const rawWpm = Math.round((totalChars / 5) / (timeElapsed / 60));

    setStats({
      wpm,
      rawWpm,
      accuracy,
      correctChars,
      incorrectChars,
      timeElapsed,
    });
  };

  const getLiveWPM = () => {
    if (!isTestActive || !startTime) return 0;
    const timeElapsed = (Date.now() - startTime) / 1000 / 60;
    const correctChars = typedChars.filter((c) => c.correct).length;
    return Math.round((correctChars / 5) / timeElapsed) || 0;
  };

  const getLiveAccuracy = () => {
    if (typedChars.length === 0) return 100;
    const correctChars = typedChars.filter((c) => c.correct).length;
    return ((correctChars / typedChars.length) * 100).toFixed(0);
  };

  const handleKeyDown = (e) => {
    if (testComplete) return;

    if (!isTestActive && e.key.length === 1) {
      setIsTestActive(true);
      setStartTime(Date.now());
    }

    if (e.key === ' ') {
      e.preventDefault();
      if (userInput.trim() === '') return;

      const currentWord = words[currentWordIndex];
      const isCorrect = userInput === currentWord;

      userInput.split('').forEach((char, idx) => {
        setTypedChars((prev) => [
          ...prev,
          {
            char,
            correct: idx < currentWord.length && char === currentWord[idx],
          },
        ]);
      });

      if (userInput.length < currentWord.length) {
        for (let i = userInput.length; i < currentWord.length; i++) {
          setTypedChars((prev) => [...prev, { char: currentWord[i], correct: false, missed: true }]);
        }
      }

      setTypedChars((prev) => [...prev, { char: ' ', correct: true }]);
      setCurrentWordIndex((prev) => prev + 1);
      setCurrentCharIndex(0);
      setUserInput('');
    } else if (e.key === 'Backspace') {
      if (userInput.length > 0) {
        setUserInput((prev) => prev.slice(0, -1));
        setCurrentCharIndex((prev) => Math.max(0, prev - 1));
      }
    }
  };

  const handleInput = (e) => {
    if (testComplete) return;
    const value = e.target.value;
    if (value.includes(' ')) return;
    setUserInput(value);
    setCurrentCharIndex(value.length);
  };

  const getCharClass = (wordIndex, charIndex) => {
    if (wordIndex < currentWordIndex) {
      const flatIndex = words
        .slice(0, wordIndex)
        .reduce((acc, word) => acc + word.length + 1, 0) + charIndex;
      const typedChar = typedChars[flatIndex];
      if (typedChar) {
        return typedChar.correct ? 'text-gray-400' : 'text-red-500';
      }
      return 'text-gray-600';
    }
    if (wordIndex === currentWordIndex && charIndex < userInput.length) {
      const currentWord = words[currentWordIndex];
      return userInput[charIndex] === currentWord[charIndex]
        ? 'text-gray-200'
        : 'text-red-500 bg-red-500/20';
    }
    if (wordIndex === currentWordIndex && charIndex === userInput.length) {
      return 'border-l-2 border-yellow-500';
    }
    return 'text-gray-600';
  };

  if (testComplete && stats) {
    return <TestResult stats={stats} onRestart={resetTest} timeMode={timeMode} />;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#323437] px-4">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 py-6">
        <div className="flex items-center space-x-2">
          <div className="text-yellow-500 font-bold text-xl">monkeytype</div>
        </div>
        <div className="flex items-center space-x-4 text-gray-500">
          <Button variant="ghost" size="icon" className="hover:text-yellow-500 hover:bg-transparent">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </Button>
          <Button variant="ghost" size="icon" className="hover:text-yellow-500 hover:bg-transparent">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Live Stats */}
      {isTestActive && (
        <div className="absolute top-32 flex items-center space-x-8 text-yellow-500">
          <div className="text-center">
            <div className="text-4xl font-bold">{getLiveWPM()}</div>
            <div className="text-xs text-gray-500 mt-1">wpm</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold">{getLiveAccuracy()}%</div>
            <div className="text-xs text-gray-500 mt-1">acc</div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="w-full max-w-4xl">
        {/* Mode Selector */}
        <div className="flex items-center justify-center space-x-2 mb-8">
          <Button variant="ghost" className="text-yellow-500 hover:bg-gray-700/50 hover:text-yellow-500">
            time
          </Button>
          <Button variant="ghost" className="text-gray-600 hover:text-gray-400 hover:bg-gray-700/50">
            words
          </Button>
          <Button variant="ghost" className="text-gray-600 hover:text-gray-400 hover:bg-gray-700/50">
            quote
          </Button>
          <Button variant="ghost" className="text-gray-600 hover:text-gray-400 hover:bg-gray-700/50">
            zen
          </Button>
        </div>

        {/* Time Selector */}
        <div className="flex items-center justify-center space-x-2 mb-12">
          {[15, 30, 60, 120].map((time) => (
            <Button
              key={time}
              variant="ghost"
              onClick={() => setTimeMode(time)}
              className={`transition-colors ${
                timeMode === time
                  ? 'text-yellow-500 hover:text-yellow-500'
                  : 'text-gray-600 hover:text-gray-400'
              } hover:bg-gray-700/50`}
            >
              {time}
            </Button>
          ))}
        </div>

        {/* Typing Area */}
        <div
          ref={wordsContainerRef}
          className="relative mb-8 text-2xl leading-relaxed font-mono"
          style={{ height: '120px', overflow: 'hidden' }}
        >
          <div className="flex flex-wrap">
            {words.slice(0, 50).map((word, wordIndex) => (
              <div key={wordIndex} className="mr-3 mb-2">
                {word.split('').map((char, charIndex) => (
                  <span
                    key={charIndex}
                    className={`${getCharClass(wordIndex, charIndex)} transition-colors duration-100`}
                  >
                    {char}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <input
            ref={inputRef}
            type="text"
            value={userInput}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            className="absolute inset-0 opacity-0 cursor-default"
            autoFocus
          />
        </div>

        {/* Timer and Restart */}
        <div className="flex items-center justify-center space-x-4 text-gray-500">
          <div className="text-2xl font-bold text-yellow-500">{timeLeft}</div>
          <Button
            variant="ghost"
            size="icon"
            onClick={resetTest}
            className="hover:text-yellow-500 hover:bg-transparent"
          >
            <RotateCcw className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center space-x-4 px-8 py-6 text-gray-600 text-sm">
        <Button variant="ghost" className="hover:text-gray-400 hover:bg-transparent text-gray-600">contact</Button>
        <Button variant="ghost" className="hover:text-gray-400 hover:bg-transparent text-gray-600">support</Button>
        <Button variant="ghost" className="hover:text-gray-400 hover:bg-transparent text-gray-600">settings</Button>
      </div>
    </div>
  );
};

export default TypingTest;
