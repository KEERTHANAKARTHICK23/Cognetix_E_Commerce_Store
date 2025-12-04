import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CheckoutSteps from '../components/CheckoutSteps';

const PaymentScreen = () => {
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('PayPal');

    const submitHandler = (e) => {
        e.preventDefault();
        localStorage.setItem('paymentMethod', JSON.stringify(paymentMethod));
        navigate('/placeorder');
    };

    return (
        <div className="flex justify-center">
            <div className="w-full max-w-md">
                <CheckoutSteps step1 step2 step3 />
                <h1 className="text-2xl font-bold mb-6 text-gray-800">Payment Method</h1>
                <form onSubmit={submitHandler}>
                    <div className="mb-6">
                        <label className="block text-gray-700 font-bold mb-2">Select Method</label>
                        <div className="flex items-center mb-2">
                            <input
                                type="radio"
                                id="PayPal"
                                name="paymentMethod"
                                value="PayPal"
                                checked
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                className="mr-2"
                            />
                            <label htmlFor="PayPal">PayPal or Credit Card</label>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition"
                    >
                        Continue
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PaymentScreen;
