
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { BrainIcon } from './icons';

const Header: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="bg-white/80 backdrop-blur-lg shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2 text-primary hover:text-accent transition-colors">
                        <BrainIcon className="h-8 w-8" />
                        <span className="text-xl font-bold text-neutral-800">Nivelate USAC</span>
                    </Link>
                    <nav className="flex items-center gap-4">
                        {user ? (
                            <>
                                <Link to="/dashboard" className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors">Dashboard</Link>
                                <Link to="/profile" className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors">Perfil</Link>
                                <Link to="/pricing" className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors">Precios</Link>
                                <button
                                    onClick={handleLogout}
                                    className="px-4 py-2 text-sm font-medium text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors"
                                >
                                    Cerrar Sesión
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/pricing" className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors">Precios</Link>
                                <Link to="/login" className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors">Iniciar Sesión</Link>
                                <Link to="/register" className="ml-2 px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-blue-700 transition-colors shadow">
                                    Registrarse
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
