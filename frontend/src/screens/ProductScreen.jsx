import { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Star, ArrowLeft } from 'lucide-react';
import CartContext from '../context/CartContext';
import Loader from '../components/Loader';
import Message from '../components/Message';

const ProductScreen = () => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [qty, setQty] = useState(1);
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch (error) {
                setError(
                    error.response && error.response.data.message
                        ? error.response.data.message
                        : error.message
                );
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product, qty);
        navigate('/cart');
    };

    if (loading) return <Loader />;
    if (error) return <Message variant="danger">{error}</Message>;
    if (!product) return <Message>Product not found</Message>;

    return (
        <div>
            <Link to="/" className="btn btn-light my-3 flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
            </Link>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-1">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-auto rounded-lg shadow-lg"
                    />
                </div>
                <div className="md:col-span-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                    <div className="flex items-center mb-4">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-5 h-5 ${i < product.rating ? 'fill-current' : 'text-gray-300'
                                        }`}
                                />
                            ))}
                        </div>
                        <span className="ml-2 text-gray-600">
                            {product.numReviews} reviews
                        </span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 mb-4">${product.price}</p>
                    <p className="text-gray-700 mb-6">{product.description}</p>

                    <div className="bg-gray-100 p-6 rounded-lg shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-semibold text-gray-700">Price:</span>
                            <span className="text-xl font-bold text-gray-900">${product.price}</span>
                        </div>
                        <div className="flex justify-between items-center mb-6">
                            <span className="font-semibold text-gray-700">Status:</span>
                            <span
                                className={`font-bold ${product.countInStock > 0 ? 'text-green-600' : 'text-red-600'
                                    }`}
                            >
                                {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>

                        {product.countInStock > 0 && (
                            <div className="flex justify-between items-center mb-6">
                                <span className="font-semibold text-gray-700">Qty:</span>
                                <select
                                    className="border rounded p-2"
                                    value={qty}
                                    onChange={(e) => setQty(Number(e.target.value))}
                                >
                                    {[...Array(product.countInStock).keys()].map((x) => (
                                        <option key={x + 1} value={x + 1}>
                                            {x + 1}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <button
                            onClick={handleAddToCart}
                            className={`w-full py-3 px-4 rounded-lg font-bold text-white transition-colors ${product.countInStock > 0
                                    ? 'bg-blue-600 hover:bg-blue-700'
                                    : 'bg-gray-400 cursor-not-allowed'
                                }`}
                            disabled={product.countInStock === 0}
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductScreen;
