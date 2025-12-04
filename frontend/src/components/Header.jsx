import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, LogOut, Search } from 'lucide-react';
import { useState, useContext } from 'react';
import CartContext from '../context/CartContext';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { cartItems } = useContext(CartContext);
    const navigate = useNavigate();

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    const logoutHandler = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-indigo-600 tracking-tight">
                        <span>Cognetix</span>
                        <span className="text-gray-900">Store</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link to="/cart" className="relative group p-2 text-gray-600 hover:text-indigo-600 transition-colors">
                            <ShoppingCart className="w-6 h-6" />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                                    {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                                </span>
                            )}
                        </Link>

                        {userInfo ? (
                            <div className="flex items-center space-x-6">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                                        {userInfo.name.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="text-sm font-medium text-gray-700">{userInfo.name}</span>
                                </div>
                                <button
                                    onClick={logoutHandler}
                                    className="flex items-center text-sm font-medium text-gray-500 hover:text-red-600 transition-colors"
                                >
                                    <LogOut className="w-4 h-4 mr-1" />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="btn btn-primary flex items-center space-x-2">
                                <User className="w-4 h-4" />
                                <span>Sign In</span>
                            </Link>
                        )}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden mt-4 py-4 border-t border-gray-100 space-y-4 animate-in slide-in-from-top-5 fade-in duration-200">
                        <Link
                            to="/cart"
                            className="flex items-center justify-between px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <div className="flex items-center space-x-3">
                                <ShoppingCart className="w-5 h-5" />
                                <span>Cart</span>
                            </div>
                            {cartItems.length > 0 && (
                                <span className="bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full text-xs font-bold">
                                    {cartItems.reduce((acc, item) => acc + item.qty, 0)} items
                                </span>
                            )}
                        </Link>

                        {userInfo ? (
                            <>
                                <div className="px-4 py-2 text-sm font-medium text-gray-500">
                                    Signed in as {userInfo.name}
                                </div>
                                <button
                                    onClick={() => {
                                        logoutHandler();
                                        setIsMenuOpen(false);
                                    }}
                                    className="w-full flex items-center space-x-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span>Logout</span>
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/login"
                                className="flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <User className="w-5 h-5" />
                                <span>Sign In</span>
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
