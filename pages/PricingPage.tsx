
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { CheckCircleIcon } from '../components/icons';
import { redirectToCheckout } from '../services/stripeService';

const PricingCard: React.FC<{
  plan: string;
  price: string;
  priceDetail: string;
  description: string;
  features: string[];
  isFeatured?: boolean;
  onButtonClick: () => void;
  loading?: boolean;
  buttonText: string;
}> = ({ plan, price, priceDetail, description, features, isFeatured = false, onButtonClick, loading = false, buttonText }) => {
  const cardClasses = `border p-8 rounded-xl flex flex-col transition-all duration-300 ${isFeatured ? 'bg-primary text-white border-primary transform lg:scale-105 shadow-2xl' : 'bg-white'}`;
  const buttonClasses = `mt-8 block w-full py-3 px-6 text-center rounded-lg font-semibold transition-colors duration-300 disabled:opacity-75 disabled:cursor-wait ${isFeatured ? 'bg-white text-primary hover:bg-neutral-100' : 'bg-primary text-white hover:bg-blue-700'}`;

  return (
    <div className={cardClasses}>
      <h3 className={`text-lg font-semibold ${isFeatured ? 'text-white' : 'text-neutral-500'}`}>{plan}</h3>
      <div className="mt-4 flex items-baseline">
        <span className="text-5xl font-extrabold tracking-tight">{price}</span>
        {priceDetail && <span className={`ml-2 text-lg ${isFeatured ? 'text-neutral-200' : 'text-neutral-500'}`}>{priceDetail}</span>}
      </div>
      <p className={`mt-5 text-lg ${isFeatured ? 'text-neutral-200' : 'text-neutral-500'}`}>{description}</p>

      <ul role="list" className="mt-8 space-y-4 flex-grow">
        {features.map(feature => (
          <li key={feature} className="flex space-x-3">
            <CheckCircleIcon className={`flex-shrink-0 w-6 h-6 ${isFeatured ? 'text-secondary' : 'text-green-500'}`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button onClick={onButtonClick} disabled={loading} className={buttonClasses}>
        {loading ? (
            <div className="flex justify-center items-center">
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-current"></div>
                <span className="ml-2">Procesando...</span>
            </div>
        ) : buttonText}
      </button>
    </div>
  );
};


const PricingPage: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleFreePlan = () => {
        navigate('/register');
    };

    const handleLifetimePurchase = async () => {
        if (!user) {
            navigate('/login?redirect=/pricing'); // Redirect back to pricing after login
            return;
        }

        setLoading(true);
        setError('');

        const result = await redirectToCheckout();

        if (result?.error) {
            setError(result.error);
        }
        
        // If redirectToCheckout is successful, the page will redirect.
        // If it fails, we should stop the loading indicator.
        setLoading(false);
    };

  return (
    <div className="bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-neutral-900">Un Plan Sencillo y Justo</h2>
          <p className="mt-4 text-xl text-neutral-600">
            Invierte en tu futuro. Un único pago para prepararte sin límites y asegurar tu ingreso a la USAC.
          </p>
        </div>

        <div className="mt-12 mx-auto max-w-lg lg:max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <PricingCard
            plan="Básico"
            price="Gratis"
            priceDetail=""
            description="Perfecto para empezar a familiarizarte con la plataforma y el contenido."
            features={[
              'Acceso al Módulo 1 (Comunicación)',
              '5 Quizzes con IA al día',
              'Seguimiento de progreso básico'
            ]}
            onButtonClick={handleFreePlan}
            buttonText="Comenzar Gratis"
          />
          <PricingCard
            plan="Acceso de por Vida"
            price="$19"
            priceDetail="pago único"
            description="La mejor opción para una preparación completa y sin límites."
            features={[
              'Acceso a TODOS los 6 módulos',
              'Quizzes con IA ilimitados',
              'Seguimiento de progreso detallado',
              'Acceso a futuras actualizaciones',
              'Licencia de por vida'
            ]}
            isFeatured
            onButtonClick={handleLifetimePurchase}
            loading={loading}
            buttonText={user ? "Obtener Acceso de por Vida" : "Iniciar Sesión para Comprar"}
          />
        </div>
        {error && <p className="text-center text-red-600 mt-6 font-semibold">{error}</p>}
        <p className="text-center mt-10 text-neutral-500">Los pagos son procesados de forma segura por Stripe. Es una compra única, sin suscripciones.</p>
      </div>
    </div>
  );
};

export default PricingPage;