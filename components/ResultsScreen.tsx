
import React from 'react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  const iqScore = 70 + Math.round((score / totalQuestions) * 70); // Simplified calculation for a plausible score

  let interpretation = '';
  if (iqScore >= 130) {
    interpretation = "Exceptional Genius!";
  } else if (iqScore >= 120) {
    interpretation = "Highly Gifted";
  } else if (iqScore >= 110) {
    interpretation = "Above Average";
  } else if (iqScore >= 90) {
    interpretation = "Average";
  } else {
    interpretation = "Below Average";
  }

  return (
    <div className="text-center flex flex-col items-center justify-center h-full animate-fade-in">
      <h2 className="text-3xl font-bold text-slate-100 mb-2">Test Complete!</h2>
      <p className="text-slate-400 mb-6">Here's how you performed.</p>

      <div className="my-6">
        <div className="w-40 h-40 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex flex-col items-center justify-center shadow-inner-lg border-4 border-slate-700">
            <span className="text-sm text-cyan-400">Your Estimated IQ</span>
            <span className="text-6xl font-bold text-white">{iqScore}</span>
            <span className="text-slate-400 text-sm">{interpretation}</span>
        </div>
      </div>
      
      <p className="text-lg text-slate-300">
        You answered <span className="font-bold text-cyan-400">{score}</span> out of{' '}
        <span className="font-bold text-cyan-400">{totalQuestions}</span> questions correctly. ({percentage}%)
      </p>

      <button
        onClick={onRestart}
        className="mt-8 px-8 py-3 bg-fuchsia-500 text-slate-900 font-bold rounded-full text-lg shadow-lg shadow-fuchsia-500/30 hover:bg-fuchsia-400 hover:scale-105 transform transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-fuchsia-300"
      >
        Try Again
      </button>
    </div>
  );
};

export default ResultsScreen;
