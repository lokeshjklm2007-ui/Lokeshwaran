
import React, { useState } from 'react';
import type { Example } from '../types';
import Quiz from './Quiz';
import InteractiveDemoModal from './InteractiveDemoModal';
import { ChevronRightIcon } from './icons';

interface ExampleCardProps {
  example: Example;
}

const ExampleCard: React.FC<ExampleCardProps> = ({ example }) => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-slate-200/80">
      <h3 className="text-2xl font-bold text-slate-800 mb-3">{example.title}</h3>
      <p className="text-slate-600 mb-4 leading-relaxed font-light italic">"{example.story}"</p>
      <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
        <p className="text-slate-700 leading-relaxed">{example.explanation}</p>
      </div>
      
      <button 
        onClick={() => setIsDemoOpen(true)}
        className="w-full bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        See the Concept in Action
        <ChevronRightIcon className="w-5 h-5 ml-2" />
      </button>

      <Quiz quiz={example.quiz} />

      <InteractiveDemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        demo={example.interactiveDemo}
      />
    </div>
  );
};

export default ExampleCard;
