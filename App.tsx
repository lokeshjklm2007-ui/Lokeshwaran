
import React, { useState, useCallback } from 'react';
import type { Concept, Example } from './types';
import { CONCEPTS_DATA } from './constants';
import { generateExampleForConcept } from './services/geminiService';
import ExampleCard from './components/ExampleCard';
import { SearchIcon, SparklesIcon } from './components/icons';

const CATEGORIES = ["Finance", "Science", "Programming", "Economics"];

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentConcept, setCurrentConcept] = useState<Concept | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const findConcept = useCallback((conceptName: string) => {
    setIsLoading(true);
    setError(null);
    const foundConcept = CONCEPTS_DATA.find(
      c => c.name.toLowerCase() === conceptName.toLowerCase()
    );

    if (foundConcept) {
      setCurrentConcept(JSON.parse(JSON.stringify(foundConcept))); // Deep copy to allow modification
    } else {
      setCurrentConcept(null);
      setError(`Concept "${conceptName}" not found in our pre-defined examples. Try one of the categories!`);
    }
    setIsLoading(false);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      findConcept(searchTerm.trim());
    }
  };

  const handleCategoryClick = (category: string) => {
    let conceptName = '';
    if (category === 'Finance') conceptName = 'Compound Interest';
    if (category === 'Science') conceptName = 'Photosynthesis';
    if (category === 'Programming') conceptName = 'Recursion';
    if (category === 'Economics') conceptName = 'Supply and Demand';
    
    setSearchTerm(conceptName);
    findConcept(conceptName);
  };
  
  const handleGenerateExample = async () => {
    if (!currentConcept) return;

    setIsGenerating(true);
    setError(null);
    try {
      const newExampleData = await generateExampleForConcept(currentConcept.name);
      const newExample: Example = {
        ...newExampleData,
        id: `gemini-${Date.now()}`
      };
      setCurrentConcept(prev => prev ? { ...prev, examples: [...prev.examples, newExample] } : null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsGenerating(false);
    }
  };


  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-40 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center">
              <h1 className="text-2xl font-bold text-blue-600 mb-4 sm:mb-0">🎓 Learn by Example Hub</h1>
              <form onSubmit={handleSearch} className="w-full sm:w-auto sm:max-w-xs flex-grow">
                  <div className="relative">
                      <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="Search for a concept..."
                          className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                      />
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <SearchIcon className="h-5 w-5 text-slate-400" />
                      </div>
                  </div>
              </form>
          </div>
      </header>
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!currentConcept && !isLoading && (
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
              Learn Any Concept with
              <br />
              <span className="text-blue-600">Real-Life Examples</span>
            </h2>
            <p className="text-lg text-slate-500 mb-8 max-w-2xl mx-auto">
              Type a concept above or choose a category to begin your learning journey.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className="bg-white border border-slate-200 text-slate-700 font-semibold py-2 px-5 rounded-full hover:bg-blue-50 hover:border-blue-300 transition-all duration-200"
                >
                  {cat}
                </button>
              ))}
            </div>
            {error && <div className="mt-8 text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>}
          </div>
        )}

        {isLoading && <div className="text-center text-lg text-slate-500">Loading...</div>}
        

        {currentConcept && (
          <div>
            <h2 className="text-3xl font-bold text-center mb-10">
              Understanding: <span className="text-blue-600">{currentConcept.name}</span>
            </h2>
             {error && <div className="mb-4 text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>}
            <div className="space-y-8">
              {currentConcept.examples.map(ex => <ExampleCard key={ex.id} example={ex} />)}
            </div>

            <div className="mt-12 text-center">
              <button
                onClick={handleGenerateExample}
                disabled={isGenerating}
                className="inline-flex items-center justify-center bg-green-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-600 transition-colors duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed transform hover:scale-105"
              >
                {isGenerating ? (
                   <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                   </>
                ) : (
                  <>
                    <SparklesIcon className="w-5 h-5 mr-2" />
                    Show me another AI example
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
