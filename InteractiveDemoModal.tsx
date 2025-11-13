
import React from 'react';
import type { Example } from '../types';
import { XMarkIcon, LightbulbIcon } from './icons';

interface InteractiveDemoModalProps {
  demo: Example['interactiveDemo'];
  isOpen: boolean;
  onClose: () => void;
}

const InteractiveDemoModal: React.FC<InteractiveDemoModalProps> = ({ demo, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative transform transition-all duration-300 ease-in-out scale-95" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors">
          <XMarkIcon className="w-6 h-6" />
        </button>
        <div className="flex items-center mb-4">
          <div className="bg-blue-100 text-blue-600 rounded-full p-3 mr-4">
            <LightbulbIcon className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">{demo.title}</h2>
        </div>
        <p className="text-slate-600 leading-relaxed">
          {demo.description}
        </p>
        <div className="mt-6 text-center text-sm text-slate-500 italic">
          This is a conceptual demonstration.
        </div>
      </div>
    </div>
  );
};

export default InteractiveDemoModal;
