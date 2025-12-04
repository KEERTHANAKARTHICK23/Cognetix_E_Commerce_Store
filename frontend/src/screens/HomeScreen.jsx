import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Star } from 'lucide-react';
import Loader from '../components/Loader';
import Message from '../components/Message';

const HomeScreen = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/products');
                setProducts(data);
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

        fetchProducts();
    }, []);

    if (loading) return <Loader />;
    if (error) return <Message variant="danger">{error}</Message>;

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Latest Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div key={product._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                        <Link to={`/product/${product._id}`}>
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-48 object-cover"
                            />
                        </Link>
                        <div className="p-4">
                            <Link to={`/product/${product._id}`}>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 truncate">
                                    {product.name}
                                </h3>
                            </Link>
                            <div className="flex items-center mb-2">
                                <div className="flex text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < product.rating ? 'fill-current' : 'text-gray-300'}`}
                                        />
                                    ))}
                                </div>
                                <span className="ml-2 text-sm text-gray-600">
                                    {product.numReviews} reviews
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">${product.price}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeScreen;
