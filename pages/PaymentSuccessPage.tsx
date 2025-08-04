
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircleIcon } from '../components/icons';

const PaymentSuccessPage: React.FC = () => {
    const navigate = useNavigate();

    // Redirect to dashboard after a few seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/dashboard');
        }, 5000); // 5 seconds

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg text-center">
                <CheckCircleIcon className="w-16 h-16 mx-auto text-green-500" />
                <h2 className="mt-6 text-3xl font-extrabold text-neutral-900">¡Pago Exitoso!</h2>
                <p className="mt-4 text-lg text-neutral-600">
                    ¡Gracias por tu compra! Has desbloqueado el acceso de por vida a todos los módulos y funcionalidades.
                </p>
                <div className="mt-6">
                    <p className="text-sm text-neutral-500">
                        Serás redirigido al dashboard en unos segundos...
                    </p>
                    <Link
                        to="/dashboard"
                        className="mt-4 inline-block w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Ir al Dashboard ahora
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccessPage;
