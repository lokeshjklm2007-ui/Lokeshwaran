
export interface Example {
  id: string;
  title: string;
  story: string;
  explanation: string;
  interactiveDemo: {
    title: string;
    description: string;
  };
  quiz: {
    question: string;
    options: string[];
    correctAnswer: string;
  };
}

export interface Concept {
  name: string;
  examples: Example[];
}
