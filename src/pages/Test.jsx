import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { testQuestions } from '../utils/testData';
import { calculateResult } from '../utils/calculation';
import Button from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

const Test = ({ onCompleteTest }) => { // Kept prop for backward compatibility if needed, but will likely use navigate
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const currentQuestion = testQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / testQuestions.length) * 100;

  const handleAnswer = (option) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = option;
    setAnswers(newAnswers);

    if (currentQuestionIndex < testQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }, 300);
    } else {
      const result = calculateResult(newAnswers);
      // Save to localStorage for history
      const historyItem = {
        id: Date.now(),
        date: new Date().toISOString(),
        result: result
      };
      const existingHistory = JSON.parse(localStorage.getItem('abo_history') || '[]');
      localStorage.setItem('abo_history', JSON.stringify([historyItem, ...existingHistory]));

      // Navigate to result
      // Passing state via location for Result page
      navigate('/result', { state: { result } });
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 animate-in fade-in zoom-in-95 duration-500">

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2 text-sm font-medium text-text-secondary">
          <span>问题 {currentQuestionIndex + 1} / {testQuestions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <Card className="mb-8 border-t-4 border-t-primary">
        <CardContent className="pt-8 pb-8">
          <h2 className="text-2xl font-bold mb-8 text-gray-900 leading-snug">
            {currentQuestion.question}
          </h2>

          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => {
              const isSelected = answers[currentQuestionIndex]?.text === option.text;
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group
                    ${isSelected
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-100 bg-white hover:border-primary/50 hover:shadow-md'
                    }`}
                >
                  <span className={`font-medium ${isSelected ? 'text-primary' : 'text-gray-700'}`}>
                    {option.text}
                  </span>
                  {isSelected && <CheckCircle2 size={20} className="text-primary" />}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="hover:bg-gray-100 text-text-secondary"
        >
          <ChevronLeft size={20} className="mr-2" /> 上一题
        </Button>

        {/* Hidden Next button, logic is auto-advance but kept structure for balance if needed or explicit skip */}
        <div />
      </div>
    </div>
  );
};

export default Test;
