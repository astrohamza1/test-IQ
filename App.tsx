
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, IQQuestion } from './types';
import { TOTAL_QUESTIONS, TEST_DURATION_SECONDS } from './constants';
import { generateIQTestQuestions } from './services/geminiService';

import Header from './components/Header';
import StartScreen from './components/StartScreen';
import QuestionCard from './components/QuestionCard';
import ResultsScreen from './components/ResultsScreen';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [questions, setQuestions] = useState<IQQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeRemaining, setTimeRemaining] = useState<number>(TEST_DURATION_SECONDS);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (gameState === GameState.TESTING && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prevTime) => prevTime - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeRemaining === 0 && gameState === GameState.TESTING) {
      setGameState(GameState.RESULTS);
    }
  }, [gameState, timeRemaining]);
  
  const handleStartTest = useCallback(async () => {
    setGameState(GameState.GENERATING);
    setError(null);
    try {
      const generatedQuestions = await generateIQTestQuestions();
      setQuestions(generatedQuestions);
      setAnswers([]);
      setCurrentQuestionIndex(0);
      setTimeRemaining(TEST_DURATION_SECONDS);
      setGameState(GameState.TESTING);
    } catch (err) {
      console.error(err);
      setError('Failed to generate questions. Please check your API key and try again.');
      setGameState(GameState.START);
    }
  }, []);

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setAnswers(newAnswers);

    if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setGameState(GameState.RESULTS);
    }
  };

  const handleRestart = () => {
    setGameState(GameState.START);
    setQuestions([]);
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setTimeRemaining(TEST_DURATION_SECONDS);
    setError(null);
  };
  
  const calculateScore = () => {
      let correctAnswers = 0;
      questions.forEach((question, index) => {
          if (answers[index] === question.correctAnswerIndex) {
              correctAnswers++;
          }
      });
      return correctAnswers;
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.START:
        return <StartScreen onStart={handleStartTest} error={error} />;
      case GameState.GENERATING:
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <Spinner />
            <p className="mt-4 text-lg text-slate-300">Generating your unique IQ test...</p>
          </div>
        );
      case GameState.TESTING:
        return questions.length > 0 ? (
          <QuestionCard
            question={questions[currentQuestionIndex]}
            onAnswer={handleAnswerSelect}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={TOTAL_QUESTIONS}
            timeRemaining={timeRemaining}
          />
        ) : null;
      case GameState.RESULTS:
        const correctAnswersCount = calculateScore();
        return (
          <ResultsScreen
            score={correctAnswersCount}
            totalQuestions={TOTAL_QUESTIONS}
            onRestart={handleRestart}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans flex flex-col items-center p-4 selection:bg-cyan-300 selection:text-cyan-900">
      <Header />
      <main className="w-full max-w-2xl flex-grow flex flex-col justify-center">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl shadow-cyan-500/10 p-6 md:p-8 min-h-[400px] flex flex-col justify-center">
            {renderContent()}
        </div>
      </main>
      <footer className="text-center py-4 text-slate-500 text-sm">
        <p>Powered by React, Tailwind CSS, and Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
