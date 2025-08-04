
import React, { useState } from 'react';

interface AuthFormProps {
    isRegister?: boolean;
    onSubmit: (email: string, pass: string) => Promise<void>;
    loading: boolean;
}

const AuthForm: React.FC<AuthFormProps> = ({ isRegister = false, onSubmit, loading }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!email || !password) {
            setError('Por favor, complete todos los campos.');
            return;
        }
        try {
            await onSubmit(email, password);
        } catch (err: any) {
            setError(err.message || 'Ocurrió un error. Inténtelo de nuevo.');
        }
    };

    return (
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-center text-neutral-800">
                {isRegister ? 'Crear una Cuenta' : 'Bienvenido de Nuevo'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="email" className="text-sm font-medium text-neutral-600 block mb-2">
                        Correo Electrónico
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-primary focus:border-primary transition"
                        placeholder="tu.correo@ejemplo.com"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password" className="text-sm font-medium text-neutral-600 block mb-2">
                        Contraseña
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-primary focus:border-primary transition"
                        placeholder="••••••••"
                        required
                    />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full px-4 py-3 font-semibold text-white bg-primary rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition disabled:bg-neutral-400"
                    >
                        {loading ? 'Procesando...' : (isRegister ? 'Registrarse' : 'Iniciar Sesión')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AuthForm;
