import { useState } from 'react';
import { BrainCircuit, CheckCircle2, XCircle, ChevronRight } from 'lucide-react';

export default function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const mockQuestions = [
    {
      id: 1,
      question: "Which hook is used to manage state in a functional component?",
      options: ["useEffect", "useState", "useContext", "useReducer"],
      correct: 1,
      explanation: "useState is the primary hook used for adding local state to React functional components."
    }
  ];

  const q = mockQuestions[currentQ];

  const handleSubmit = () => {
    if (selected === null) return;
    setIsSubmitted(true);
  };

  const handleNext = () => {
    // move to next question or show results
    setIsSubmitted(false);
    setSelected(null);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto h-full flex flex-col justify-center">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
            <BrainCircuit size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">React Basics Quiz</h1>
            <p className="text-slate-500">Question {currentQ + 1} of {mockQuestions.length}</p>
          </div>
        </div>
        <div className="bg-slate-100 px-4 py-2 rounded-full font-medium text-slate-600">
          Score: 0
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Progress bar */}
        <div className="w-full bg-slate-100 h-2">
          <div className="bg-purple-500 h-2 transition-all duration-500" style={{ width: `${((currentQ + 1) / mockQuestions.length) * 100}%` }}></div>
        </div>

        <div className="p-8">
          <h2 className="text-xl font-medium text-slate-800 mb-8 leading-relaxed">
            {q.question}
          </h2>

          <div className="space-y-4">
            {q.options.map((opt, i) => {
              const isCorrect = i === q.correct;
              const isSelected = selected === i;
              
              let styles = "border-slate-200 hover:border-purple-300 hover:bg-purple-50 text-slate-700";
              
              if (isSubmitted) {
                if (isCorrect) {
                  styles = "border-green-500 bg-green-50 text-green-800";
                } else if (isSelected && !isCorrect) {
                  styles = "border-red-500 bg-red-50 text-red-800";
                } else {
                  styles = "border-slate-200 opacity-50";
                }
              } else if (isSelected) {
                styles = "border-purple-500 bg-purple-50 ring-2 ring-purple-200 text-purple-800";
              }

              return (
                <button
                  key={i}
                  onClick={() => !isSubmitted && setSelected(i)}
                  disabled={isSubmitted}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 flex items-center justify-between ${styles}`}
                >
                  <span className="font-medium">{opt}</span>
                  {isSubmitted && isCorrect && <CheckCircle2 className="text-green-500" size={20} />}
                  {isSubmitted && isSelected && !isCorrect && <XCircle className="text-red-500" size={20} />}
                </button>
              );
            })}
          </div>

          {isSubmitted && (
            <div className="mt-8 p-5 bg-blue-50 border border-blue-100 rounded-xl">
              <h3 className="font-semibold text-blue-900 mb-2">Explanation</h3>
              <p className="text-blue-800 text-sm leading-relaxed">{q.explanation}</p>
            </div>
          )}

          <div className="mt-8 flex justify-end">
            {!isSubmitted ? (
              <button 
                onClick={handleSubmit}
                disabled={selected === null}
                className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-xl transition-colors disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-purple-600/20"
              >
                Submit Answer
              </button>
            ) : (
              <button 
                onClick={handleNext}
                className="bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-8 rounded-xl transition-colors flex items-center gap-2 shadow-lg shadow-slate-900/20"
              >
                Next Question <ChevronRight size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
