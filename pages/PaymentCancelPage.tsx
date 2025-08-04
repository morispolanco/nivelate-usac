
import React from 'react';
import { Link } from 'react-router-dom';

const PaymentCancelPage: React.FC = () => {
    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg text-center">
                 <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mx-auto text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="mt-6 text-3xl font-extrabold text-neutral-900">Pago Cancelado</h2>
                <p className="mt-4 text-lg text-neutral-600">
                    Tu transacción no fue completada. No se ha realizado ningún cargo.
                </p>
                <div className="mt-6">
                    <p className="text-sm text-neutral-500">
                        Puedes volver a intentar la compra cuando quieras.
                    </p>
                    <Link
                        to="/pricing"
                        className="mt-4 inline-block w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Volver a la página de Precios
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentCancelPage;
