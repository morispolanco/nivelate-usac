
import React from 'react';
import { Link } from 'react-router-dom';
import { Module } from '../types';
import ProgressBar from './ProgressBar';
import { BookOpenIcon, ArrowRightIcon } from './icons';

interface ModuleCardProps {
    module: Module;
    progress: number;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, progress }) => {
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <div className="p-6 flex-grow">
                <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                        <div className="bg-primary/10 p-3 rounded-lg">
                            <BookOpenIcon className="h-6 w-6 text-primary" />
                        </div>
                    </div>
                    <div>
                        <div className="uppercase tracking-wide text-sm text-primary font-semibold">{module.title}</div>
                        <p className="mt-2 text-neutral-600 text-sm">{module.description}</p>
                    </div>
                </div>
            </div>
            <div className="p-6 bg-neutral-50">
                 <ProgressBar progress={progress} />
                 <Link to={`/module/${module.id}`} className="block mt-4 text-center w-full px-4 py-2 font-semibold text-white bg-primary rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                    <span>Empezar Módulo</span>
                    <ArrowRightIcon className="h-4 w-4"/>
                </Link>
            </div>
        </div>
    );
};

export default ModuleCard;
