
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MODULES } from '../constants';
import { useProgress } from '../hooks/useProgress';
import { CheckCircleIcon, ArrowRightIcon } from '../components/icons';

const ModulePage: React.FC = () => {
    const { moduleId } = useParams<{ moduleId: string }>();
    const navigate = useNavigate();
    const { progress } = useProgress();

    const module = MODULES.find(m => m.id === moduleId);

    if (!module) {
        return <div className="text-center py-10">Módulo no encontrado.</div>;
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button onClick={() => navigate('/dashboard')} className="mb-6 text-sm font-medium text-primary hover:underline">
                &larr; Volver a Módulos
            </button>
            <h1 className="text-3xl font-bold text-neutral-800">{module.title}</h1>
            <p className="mt-2 text-neutral-600 max-w-2xl">{module.description}</p>
            
            <div className="mt-8 space-y-4">
                {module.units.map(unit => {
                    const unitProgress = progress[unit.id];
                    const isCompleted = unitProgress?.completed;

                    return (
                        <Link 
                            key={unit.id}
                            to={`/unit/${module.id}/${unit.id}`}
                            className="block bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex-grow">
                                    <h3 className="text-lg font-semibold text-neutral-800">{unit.title}</h3>
                                    <p className="text-sm text-neutral-500 mt-1">{unit.description}</p>
                                </div>
                                <div className="flex items-center gap-4 ml-4 flex-shrink-0">
                                    {isCompleted && (
                                        <div className="flex items-center gap-1 text-green-600">
                                            <CheckCircleIcon className="h-6 w-6" />
                                            <span className="font-medium text-sm hidden sm:inline">Completado</span>
                                        </div>
                                    )}
                                    <ArrowRightIcon className="h-6 w-6 text-neutral-400" />
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default ModulePage;
