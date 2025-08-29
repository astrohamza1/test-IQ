
import React, { useState, useEffect } from 'react';
import { IQQuestion } from '../types';

interface QuestionCardProps {
  question: IQQuestion;
  onAnswer: (answerIndex: number) => void;
  questionNumber: number;
  totalQuestions: number;
  timeRemaining: number;
}

const TimerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
);


const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer, questionNumber, totalQuestions, timeRemaining }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [question]);

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    setTimeout(() => {
      onAnswer(index);
    }, 500); // Delay for visual feedback
  };

  const progressPercentage = (questionNumber / totalQuestions) * 100;
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  return (
    <div className="flex flex-col h-full animate-fade-in-fast">
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2 text-slate-400">
          <p>Question {questionNumber} of {totalQuestions}</p>
          <div className="flex items-center gap-2 bg-slate-700/50 px-3 py-1 rounded-full text-sm">
            <TimerIcon className="w-4 h-4 text-cyan-400"/>
            <span>{minutes}:{seconds < 10 ? `0${seconds}` : seconds}</span>
          </div>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div className="bg-cyan-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
        </div>
      </div>
      
      <div className="flex-grow flex flex-col justify-center">
        <h3 className="text-xl md:text-2xl font-semibold mb-6 text-slate-100 text-center">{question.question}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            let buttonClass = "w-full text-left p-4 rounded-lg border-2 border-slate-600 hover:border-cyan-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed";
            if (isSelected) {
              buttonClass += " bg-cyan-500/20 border-cyan-500 ring-2 ring-cyan-500";
            } else {
              buttonClass += " bg-slate-700/50";
            }

            return (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                className={buttonClass}
                disabled={isAnswered}
              >
                <span className="font-mono text-cyan-400 mr-3">{String.fromCharCode(65 + index)}.</span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
