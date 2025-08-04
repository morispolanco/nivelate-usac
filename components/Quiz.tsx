
import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircleIcon, StarIcon } from './icons';

interface QuizProps {
    questions: QuizQuestion[];
    onComplete: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [isAnswered, setIsAnswered] = useState(false);

    const currentQuestion = questions[currentQuestionIndex];

    const handleAnswerSelect = (answer: string) => {
        if (isAnswered) return;
        setSelectedAnswer(answer);
        setIsAnswered(true);

        if (answer === currentQuestion.correctAnswer) {
            setScore(prev => prev + 1);
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedAnswer(null);
            setIsAnswered(false);
        } else {
            setShowResult(true);
            const finalScore = ((score + (selectedAnswer === currentQuestion.correctAnswer && !isAnswered ? 1 : 0)) / questions.length) * 100;
            onComplete(Math.round(finalScore));
        }
    };
    
    if (showResult) {
        const finalPercentage = Math.round((score / questions.length) * 100);
        return (
            <div className="p-8 bg-white rounded-xl shadow-lg text-center animate-fade-in">
                <h2 className="text-2xl font-bold text-neutral-800">¡Quiz Completado!</h2>
                <div className="my-6">
                    <p className="text-lg text-neutral-600">Tu puntuación final es:</p>
                    <p className={`text-6xl font-bold my-2 ${finalPercentage > 70 ? 'text-green-500' : 'text-yellow-500'}`}>{finalPercentage}%</p>
                    <div className="flex justify-center my-4">
                        {[...Array(5)].map((_, i) => (
                            <StarIcon key={i} className={`h-8 w-8 ${i < Math.round(finalPercentage / 20) ? 'text-yellow-400 fill-current' : 'text-neutral-300'}`} />
                        ))}
                    </div>
                </div>
                <button onClick={() => window.location.reload()} className="w-full max-w-xs px-6 py-3 font-semibold text-white bg-primary rounded-lg hover:bg-blue-700 transition-colors">
                    Volver a la unidad
                </button>
            </div>
        )
    }

    if (!questions || questions.length === 0) {
        return <div className="p-8 bg-white rounded-xl shadow-lg text-center">No se pudieron cargar las preguntas.</div>;
    }

    const getButtonClass = (option: string) => {
        if (!isAnswered) {
            return "bg-white hover:bg-primary/10 border-neutral-300";
        }
        if (option === currentQuestion.correctAnswer) {
            return "bg-green-100 border-green-500 text-green-800";
        }
        if (option === selectedAnswer) {
            return "bg-red-100 border-red-500 text-red-800";
        }
        return "bg-white border-neutral-300 opacity-70";
    };

    return (
        <div className="p-6 sm:p-8 bg-white rounded-xl shadow-lg animate-fade-in w-full max-w-2xl mx-auto">
            <div className="mb-4">
                <p className="text-sm font-semibold text-primary">Pregunta {currentQuestionIndex + 1} de {questions.length}</p>
                <h3 className="text-xl font-semibold text-neutral-800 mt-1">{currentQuestion.question}</h3>
            </div>
            <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => handleAnswerSelect(option)}
                        disabled={isAnswered}
                        className={`w-full text-left p-4 border rounded-lg transition-all duration-300 flex items-center gap-4 ${getButtonClass(option)}`}
                    >
                         <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 ${getButtonClass(option)}`}></div>
                        <span>{option}</span>
                    </button>
                ))}
            </div>
            {isAnswered && (
                <div className="mt-6 p-4 bg-neutral-50 rounded-lg animate-fade-in border-l-4 border-accent">
                    <h4 className="font-bold text-neutral-700">Explicación:</h4>
                    <p className="text-neutral-600 mt-1">{currentQuestion.explanation}</p>
                </div>
            )}
            <div className="mt-6 text-right">
                <button
                    onClick={handleNext}
                    disabled={!isAnswered}
                    className="px-8 py-3 font-semibold text-white bg-primary rounded-lg hover:bg-blue-700 disabled:bg-neutral-400 disabled:cursor-not-allowed transition-colors"
                >
                    {currentQuestionIndex < questions.length - 1 ? 'Siguiente' : 'Finalizar Quiz'}
                </button>
            </div>
        </div>
    );
};

export default Quiz;
