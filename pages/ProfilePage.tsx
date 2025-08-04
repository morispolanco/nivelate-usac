
import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useProgress } from '../hooks/useProgress';
import { MODULES } from '../constants';
import ProgressBar from '../components/ProgressBar';
import { UserIcon, StarIcon, BookOpenIcon } from '../components/icons';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const { progress, loading } = useProgress();

  const totalUnits = MODULES.reduce((acc, module) => acc + module.units.length, 0);
  const completedUnits = Object.values(progress).filter(p => p.completed).length;
  const overallProgress = totalUnits > 0 ? (completedUnits / totalUnits) * 100 : 0;

  const quizScores = Object.values(progress)
    .map(p => p.quizScore)
    .filter((score): score is number => score !== null);
  
  const averageScore = quizScores.length > 0
    ? quizScores.reduce((acc, score) => acc + score, 0) / quizScores.length
    : 0;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-neutral-800 mb-8">Mi Perfil y Progreso</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <UserIcon className="w-24 h-24 mx-auto text-neutral-400 bg-neutral-100 rounded-full p-4"/>
            <h2 className="mt-4 text-2xl font-bold text-neutral-800">{user?.email}</h2>
            <p className="text-sm text-neutral-500">Estudiante Nivelate USAC</p>
             <span className="mt-4 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-secondary/20 text-yellow-800">
                Plan Pro
            </span>
          </div>
        </div>

        {/* Progress Stats */}
        <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-neutral-800">Resumen de Actividad</h3>
                <div className="mt-6 space-y-6">
                    <div>
                        <h4 className="text-lg font-semibold text-neutral-700 mb-2">Progreso General</h4>
                        <ProgressBar progress={overallProgress} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="bg-primary/5 p-4 rounded-lg flex items-center gap-4">
                            <div className="bg-primary/10 p-3 rounded-full">
                                <BookOpenIcon className="h-6 w-6 text-primary"/>
                            </div>
                            <div>
                                <p className="text-sm text-neutral-600">Unidades Completadas</p>
                                <p className="text-2xl font-bold text-neutral-800">{completedUnits} <span className="text-lg font-normal">/ {totalUnits}</span></p>
                            </div>
                        </div>
                         <div className="bg-secondary/10 p-4 rounded-lg flex items-center gap-4">
                            <div className="bg-secondary/20 p-3 rounded-full">
                                <StarIcon className="h-6 w-6 text-yellow-600"/>
                            </div>
                            <div>
                                <p className="text-sm text-yellow-800">Puntaje Promedio</p>
                                <p className="text-2xl font-bold text-neutral-800">{averageScore.toFixed(1)}%</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
