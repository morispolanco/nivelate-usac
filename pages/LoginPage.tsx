
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import AuthForm from '../components/AuthForm';

const LoginPage: React.FC = () => {
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (email: string, pass: string) => {
        const { error } = await login(email, pass);
        if (!error) {
            navigate('/dashboard');
        } else {
            console.error("Login failed:", error);
            throw new Error(error.message || 'Error al iniciar sesión. Verifique sus credenciales.');
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <AuthForm onSubmit={handleLogin} loading={loading} />
                 <p className="mt-2 text-center text-sm text-neutral-600">
                    ¿No tienes una cuenta?{' '}
                    <Link to="/register" className="font-medium text-primary hover:text-accent">
                        Regístrate aquí
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
