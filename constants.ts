
import type { Concept } from './types';

export const CONCEPTS_DATA: Concept[] = [
  {
    name: 'Compound Interest',
    examples: [
      {
        id: 'ci-1',
        title: 'The Magical Savings Jar',
        story: 'Lily has a magical savings jar. Every day, the jar adds 1% of the money inside as a bonus. If she starts with $100, on day one she gets $1. The next day, she gets 1% of $101, not just the original $100. Her money grows faster and faster!',
        explanation: 'This is compound interest in action. You earn interest not only on your initial investment (the principal) but also on the accumulated interest from previous periods. It\'s like your money is making its own money.',
        interactiveDemo: {
          title: 'Savings Jar Calculator',
          description: 'Imagine a slider where you can adjust the initial amount, interest rate, and time. As you move the sliders, a graph visualizes how the savings grow exponentially compared to simple interest, which would only add $1 every day.',
        },
        quiz: {
          question: 'In the story, why did Lily\'s bonus money increase after the first day?',
          options: [
            'She added more money herself.',
            'The jar gave her a bigger bonus rate.',
            'She earned interest on her previous interest.',
            'The magic was wearing off.',
          ],
          correctAnswer: 'She earned interest on her previous interest.',
        },
      },
    ],
  },
  {
    name: 'Photosynthesis',
    examples: [
      {
        id: 'ps-1',
        title: 'The Plant\'s Solar Kitchen',
        story: 'A sunflower plant is like a tiny chef. It uses sunlight as energy for its stove, takes carbon dioxide from the air and water from the ground as ingredients. It cooks them up in its leaves (the kitchen) to make its own food (sugar) and releases oxygen as a byproduct, which we breathe!',
        explanation: 'Photosynthesis is the process used by plants, algae, and certain bacteria to convert light energy into chemical energy. Through this process, they can "feed" themselves. The key ingredients are sunlight, water, and carbon dioxide, and the products are glucose (sugar/food) and oxygen.',
        interactiveDemo: {
          title: 'Build a Plant Cell',
          description: 'A drag-and-drop game where you place sunlight, water, and CO2 into a diagram of a plant cell. When all ingredients are present, an animation shows glucose being created and oxygen being released from the chloroplasts.',
        },
        quiz: {
          question: 'What is the "food" that the sunflower makes for itself?',
          options: [
            'Water',
            'Sunlight',
            'Sugar (Glucose)',
            'Carbon Dioxide',
          ],
          correctAnswer: 'Sugar (Glucose)',
        },
      },
    ],
  },
  {
      name: "Recursion",
      examples: [
          {
              id: 'rec-1',
              title: "The Russian Nesting Dolls",
              story: "Imagine you have a set of Russian nesting dolls. You open the largest doll, and inside you find a slightly smaller doll. You open that one, and find another, even smaller one. You keep repeating this process until you find the smallest, solid doll that can't be opened.",
              explanation: "Recursion in programming is a method where a function calls itself to solve a smaller version of the same problem. Each time the function calls itself, it's like opening a smaller doll. The 'base case' is the smallest doll that stops the process.",
              interactiveDemo: {
                  title: "Factorial Calculator",
                  description: "Enter a number, and see how the factorial is calculated step-by-step using recursion. The visualization would show each function call being added to a stack, and then resolving one by one as they return their values.",
              },
              quiz: {
                  question: "In the nesting dolls analogy, what is the 'base case'?",
                  options: [
                      "The largest doll",
                      "The number of dolls",
                      "The smallest, solid doll",
                      "The act of opening a doll"
                  ],
                  correctAnswer: "The smallest, solid doll"
              }
          }
      ]
  },
   {
      name: "Supply and Demand",
      examples: [
          {
              id: 'sd-1',
              title: "The Trendy Toy Craze",
              story: "This holiday season, everyone wants the 'Galactic Glider' toy. The toy stores only have 100 in stock (low supply), but thousands of kids want one (high demand). Because so many people want it, stores can sell it for a very high price. After the holidays, fewer people want the toy (low demand), so stores lower the price to sell the remaining ones.",
              explanation: "This is the law of supply and demand. When demand for an item is high and supply is low, the price goes up. When supply is high and demand is low, the price goes down. The 'market price' is the point where buyers and sellers agree.",
              interactiveDemo: {
                  title: "Lemonade Stand Simulator",
                  description: "An interactive game where you set the price of a cup of lemonade. A weather forecast affects demand (hot day = high demand). You have a limited number of lemons (supply). The goal is to find the perfect price to sell out and maximize profit.",
              },
              quiz: {
                  question: "Why did the Galactic Glider's price go up before the holidays?",
                  options: [
                      "It was a better quality toy.",
                      "More stores started selling it.",
                      "Demand was high, but supply was low.",
                      "The manufacturing cost increased."
                  ],
                  correctAnswer: "Demand was high, but supply was low."
              }
          }
      ]
  }
];
