
import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useProgress } from '../hooks/useProgress';
import { MODULES } from '../constants';
import ModuleCard from '../components/ModuleCard';
import { Module } from '../types';

const DashboardPage: React.FC = () => {
    const { user } = useAuth();
    const { progress, loading } = useProgress();

    const getModuleProgress = (module: Module): number => {
        const totalUnits = module.units.length;
        if (totalUnits === 0) return 100;

        const completedUnits = module.units.filter(unit => progress[unit.id]?.completed).length;
        return (completedUnits / totalUnits) * 100;
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-neutral-800">Bienvenido, {user?.email}</h1>
                <p className="mt-2 text-neutral-600">Elige un módulo para comenzar o continuar tu preparación.</p>
            </div>
            {loading ? (
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="bg-white rounded-xl shadow-md h-60 animate-pulse"></div>
                    ))}
                 </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MODULES.map(module => (
                        <ModuleCard 
                            key={module.id}
                            module={module}
                            progress={getModuleProgress(module)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default DashboardPage;
