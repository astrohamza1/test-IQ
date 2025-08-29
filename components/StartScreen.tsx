
import React from 'react';
import { TOTAL_QUESTIONS, TEST_DURATION_SECONDS } from '../constants';

interface StartScreenProps {
  onStart: () => void;
  error: string | null;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart, error }) => {
  const totalMinutes = Math.floor(TEST_DURATION_SECONDS / 60);

  return (
    <div className="text-center flex flex-col items-center justify-center h-full animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-slate-100">Welcome to the IQ Challenge</h2>
      <p className="max-w-md mx-auto text-slate-300 mb-6">
        This is a timed test designed to assess your cognitive abilities. You will be presented with{' '}
        <span className="font-bold text-cyan-400">{TOTAL_QUESTIONS} questions</span> and you have{' '}
        <span className="font-bold text-cyan-400">{totalMinutes} minutes</span> to complete them.
      </p>
      <p className="text-slate-400 text-sm mb-8">
        Click the button below to begin when you are ready. Good luck!
      </p>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      <button
        onClick={onStart}
        className="px-8 py-3 bg-cyan-500 text-slate-900 font-bold rounded-full text-lg shadow-lg shadow-cyan-500/30 hover:bg-cyan-400 hover:scale-105 transform transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-300"
      >
        Start Test
      </button>
    </div>
  );
};

export default StartScreen;
