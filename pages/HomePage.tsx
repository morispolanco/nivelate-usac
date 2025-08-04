
import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpenIcon, StarIcon, CheckCircleIcon, BrainIcon } from '../components/icons';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg text-center">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
            {icon}
        </div>
        <h3 className="mt-6 text-lg font-bold text-neutral-800">{title}</h3>
        <p className="mt-2 text-sm text-neutral-600">{children}</p>
    </div>
);


const HomePage: React.FC = () => {
    return (
        <div className="bg-neutral-50">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32 text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-900 tracking-tight">
                        <span className="block">Domina el Examen de Lenguaje</span>
                        <span className="block text-primary">Ingresa a la USAC</span>
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto text-lg text-neutral-600">
                        La plataforma definitiva para prepararte con la guía temática oficial. Estudia de forma interactiva, divertida y efectiva.
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                        <Link to="/register" className="px-8 py-3 text-lg font-semibold text-white bg-primary rounded-lg shadow-md hover:bg-blue-700 transition-transform hover:scale-105">
                            Empezar Gratis
                        </Link>
                        <Link to="/pricing" className="px-8 py-3 text-lg font-semibold text-primary bg-white rounded-lg shadow-md hover:bg-neutral-100 transition-transform hover:scale-105">
                            Ver Planes
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-16 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-neutral-800">¿Por qué Nivelate USAC?</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-md text-neutral-600">
                           Herramientas diseñadas para maximizar tu aprendizaje y asegurar tu éxito.
                        </p>
                    </div>
                    <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                        <FeatureCard icon={<BookOpenIcon className="w-6 h-6"/>} title="Contenido Oficial">
                            Toda la guía temática de Lenguaje de la USAC, estructurada en módulos fáciles de seguir.
                        </FeatureCard>
                        <FeatureCard icon={<BrainIcon className="w-6 h-6"/>} title="Quizzes con IA">
                            Practica con preguntas ilimitadas generadas por la IA de Google Gemini para cada tema.
                        </FeatureCard>
                         <FeatureCard icon={<CheckCircleIcon className="w-6 h-6"/>} title="Seguimiento de Progreso">
                           Visualiza tu avance, revisa tus resultados y mantente motivado con nuestro dashboard.
                        </FeatureCard>
                        <FeatureCard icon={<StarIcon className="w-6 h-6"/>} title="Gamificación">
                            Gana insignias y puntos por tu esfuerzo. ¡Aprender nunca fue tan divertido!
                        </FeatureCard>
                    </div>
                </div>
            </div>
            
             {/* Footer */}
            <footer className="bg-neutral-800 text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
                    <p>&copy; {new Date().getFullYear()} Nivelate USAC. Un proyecto para futuros San Carlistas.</p>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;
