
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MODULES } from '../constants';
import { generateQuizQuestions } from '../services/geminiService';
import { QuizQuestion } from '../types';
import Quiz from '../components/Quiz';
import { useProgress } from '../hooks/useProgress';
import { BrainIcon } from '../components/icons';

const UnitPage: React.FC = () => {
    const { moduleId, unitId } = useParams<{ moduleId: string, unitId: string }>();
    const navigate = useNavigate();
    const { updateUnitProgress } = useProgress();

    const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
    const [isLoadingQuiz, setIsLoadingQuiz] = useState(false);
    const [showQuiz, setShowQuiz] = useState(false);

    const module = MODULES.find(m => m.id === moduleId);
    const unit = module?.units.find(u => u.id === unitId);

    if (!unit || !moduleId) {
        return <div className="text-center py-10">Unidad no encontrada.</div>;
    }

    const handleGenerateQuiz = async () => {
        setIsLoadingQuiz(true);
        setShowQuiz(false);
        const questions = await generateQuizQuestions(unit.title, unit.description);
        setQuizQuestions(questions);
        setIsLoadingQuiz(false);
        if (questions.length > 0) {
            setShowQuiz(true);
        } else {
            alert('Hubo un error al generar el quiz. Por favor, intenta de nuevo.');
        }
    };
    
    const handleQuizComplete = (score: number) => {
        if(unitId) {
            updateUnitProgress(unitId, score);
        }
        setShowQuiz(false); // Or maybe show a results screen before this
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button onClick={() => navigate(`/module/${moduleId}`)} className="mb-6 text-sm font-medium text-primary hover:underline">
                &larr; Volver a la Lista de Unidades
            </button>
            <div className="bg-white p-8 rounded-xl shadow-lg">
                <h1 className="text-3xl font-bold text-neutral-800">{unit.title}</h1>
                <p className="mt-4 text-lg text-neutral-600 leading-relaxed">{unit.theory}</p>
            </div>
            
            <div className="mt-8">
                {showQuiz ? (
                    <Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
                ) : (
                    <div className="text-center p-8 bg-primary/5 rounded-xl border-2 border-dashed border-primary/20">
                         <h2 className="text-2xl font-bold text-neutral-800">¿Listo para practicar?</h2>
                         <p className="mt-2 text-neutral-600">Pon a prueba tus conocimientos con un quiz generado por IA.</p>
                        <button
                            onClick={handleGenerateQuiz}
                            disabled={isLoadingQuiz}
                            className="mt-6 inline-flex items-center gap-2 px-8 py-3 font-semibold text-white bg-primary rounded-lg shadow-md hover:bg-blue-700 disabled:bg-neutral-400 transition-all hover:scale-105"
                        >
                            {isLoadingQuiz ? (
                                <>
                                 <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                                 <span>Generando...</span>
                                </>
                            ) : (
                                <>
                                 <BrainIcon className="h-5 w-5"/>
                                 <span>Generar Cuestionario de Práctica</span>
                                </>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UnitPage;
