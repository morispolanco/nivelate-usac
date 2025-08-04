
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import AuthForm from '../components/AuthForm';

const RegisterPage: React.FC = () => {
    const { register, loading } = useAuth();
    const navigate = useNavigate();

    const handleRegister = async (email: string, pass: string) => {
        const { error } = await register(email, pass);
        if (!error) {
            navigate('/dashboard');
        } else {
            console.error("Registration failed:", error);
            throw new Error(error.message || 'No se pudo crear la cuenta.');
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <AuthForm isRegister onSubmit={handleRegister} loading={loading} />
                 <p className="mt-2 text-center text-sm text-neutral-600">
                    ¿Ya tienes una cuenta?{' '}
                    <Link to="/login" className="font-medium text-primary hover:text-accent">
                        Inicia sesión
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
