
import React, { useState } from 'react';
import type { Example } from '../types';

interface QuizProps {
  quiz: Example['quiz'];
}

const Quiz: React.FC<QuizProps> = ({ quiz }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);
  };

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-slate-100 hover:bg-blue-100 text-slate-700';
    }
    if (option === quiz.correctAnswer) {
      return 'bg-green-100 text-green-800 ring-2 ring-green-500';
    }
    if (option === selectedAnswer) {
      return 'bg-red-100 text-red-800 ring-2 ring-red-500';
    }
    return 'bg-slate-100 text-slate-500';
  };

  return (
    <div className="mt-6 p-5 bg-slate-50 rounded-lg border border-slate-200">
      <h4 className="font-semibold text-slate-700 mb-3">🧠 Can you spot where the concept applies?</h4>
      <p className="text-slate-600 mb-4">{quiz.question}</p>
      <div className="space-y-2">
        {quiz.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerClick(option)}
            className={`w-full text-left p-3 rounded-md transition-all duration-200 ${getButtonClass(option)}`}
            disabled={isAnswered}
          >
            {option}
          </button>
        ))}
      </div>
      {isAnswered && (
        <div className="mt-4 text-sm font-medium">
          {selectedAnswer === quiz.correctAnswer ? (
            <p className="text-green-600">🎉 Correct! Well done.</p>
          ) : (
            <p className="text-red-600">🤔 Not quite. The correct answer was: "{quiz.correctAnswer}"</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Quiz;
