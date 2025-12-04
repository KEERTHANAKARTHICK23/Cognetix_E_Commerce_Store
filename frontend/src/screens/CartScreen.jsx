import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import CartContext from '../context/CartContext';

const CartScreen = () => {
    const { cartItems, removeFromCart, addToCart } = useContext(CartContext);

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <div className="bg-blue-50 p-4 rounded-lg text-blue-700">
                    Your cart is empty. <Link to="/" className="font-bold underline">Go Back</Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        {cartItems.map((item) => (
                            <div key={item._id} className="flex items-center justify-between bg-white p-4 mb-4 rounded-lg shadow-sm">
                                <div className="flex items-center space-x-4">
                                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                                    <div>
                                        <Link to={`/product/${item._id}`} className="text-lg font-semibold text-gray-800 hover:text-blue-600">
                                            {item.name}
                                        </Link>
                                        <p className="text-gray-600">${item.price}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <select
                                        className="border rounded p-1"
                                        value={item.qty}
                                        onChange={(e) => addToCart(item, Number(e.target.value) - item.qty)}
                                    >
                                        {[...Array(item.countInStock).keys()].map((x) => (
                                            <option key={x + 1} value={x + 1}>
                                                {x + 1}
                                            </option>
                                        ))}
                                    </select>
                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                            <div className="flex justify-between mb-2">
                                <span>Items:</span>
                                <span>{cartItems.reduce((acc, item) => acc + item.qty, 0)}</span>
                            </div>
                            <div className="flex justify-between mb-4 text-xl font-bold">
                                <span>Subtotal:</span>
                                <span>${subtotal}</span>
                            </div>
                            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartScreen;
