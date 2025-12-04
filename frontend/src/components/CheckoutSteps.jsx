import { Link } from 'react-router-dom';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
    return (
        <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
                {step1 ? (
                    <Link to="/login" className="text-blue-600 font-bold">Sign In</Link>
                ) : (
                    <span className="text-gray-400">Sign In</span>
                )}
                <span className="text-gray-400">{'>'}</span>
                {step2 ? (
                    <Link to="/shipping" className="text-blue-600 font-bold">Shipping</Link>
                ) : (
                    <span className="text-gray-400">Shipping</span>
                )}
                <span className="text-gray-400">{'>'}</span>
                {step3 ? (
                    <Link to="/payment" className="text-blue-600 font-bold">Payment</Link>
                ) : (
                    <span className="text-gray-400">Payment</span>
                )}
                <span className="text-gray-400">{'>'}</span>
                {step4 ? (
                    <Link to="/placeorder" className="text-blue-600 font-bold">Place Order</Link>
                ) : (
                    <span className="text-gray-400">Place Order</span>
                )}
            </div>
        </div>
    );
};

export default CheckoutSteps;
