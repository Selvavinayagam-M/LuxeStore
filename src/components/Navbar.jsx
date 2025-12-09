import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { totalItems, cartItems } = useCart();
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
            setIsSearchOpen(false);
            setIsOpen(false);
        }
    };

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="shrink-0 flex items-center">
                        <Link to="/" className="text-2xl font-bold bg-linear-to-r from-primary to-accent bg-clip-text text-transparent cursor-pointer">
                            LuxeStore
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-600 hover:text-primary transition-colors">Home</Link>
                        <Link to="/shop" className="text-gray-600 hover:text-primary transition-colors">Shop</Link>
                        <Link to="/new-arrivals" className="text-gray-600 hover:text-primary transition-colors">New Arrivals</Link>
                        <Link to="/lookbook" className="text-gray-600 hover:text-primary transition-colors">Look Book</Link>
                        <Link to="/about" className="text-gray-600 hover:text-primary transition-colors">About</Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-6">
                        {isSearchOpen ? (
                            <form onSubmit={handleSearch} className="relative">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    autoFocus
                                    className="pl-3 pr-10 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                                <button type="button" onClick={() => setIsSearchOpen(false)} className="absolute right-2 top-1.5 text-gray-500 hover:text-gray-700">
                                    <X className="w-4 h-4" />
                                </button>
                            </form>
                        ) : (
                            <button onClick={() => setIsSearchOpen(true)} className="text-gray-600 hover:text-primary transition-colors">
                                <Search className="w-5 h-5" />
                            </button>
                        )}

                        <div className="relative">
                            <button
                                onClick={() => setIsCartOpen(!isCartOpen)}
                                className="text-gray-600 hover:text-primary transition-colors relative block py-2 focus:outline-none"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                {totalItems > 0 && (
                                    <span className="absolute -top-1 -right-2 bg-accent text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                                        {totalItems}
                                    </span>
                                )}
                            </button>

                            {/* Mini Cart Dropdown */}
                            <AnimatePresence>
                                {isCartOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50"
                                    >
                                        <div className="p-4">
                                            <div className="flex justify-between items-center mb-4">
                                                <h3 className="text-lg font-semibold text-gray-900">Shopping Cart ({totalItems})</h3>
                                                <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-gray-600">
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                            {cartItems.length === 0 ? (
                                                <p className="text-gray-500 text-center py-4">Your cart is empty</p>
                                            ) : (
                                                <>
                                                    <div className="space-y-4 max-h-64 overflow-y-auto mb-4 scrollbar-thin scrollbar-thumb-gray-200">
                                                        {cartItems.map((item) => (
                                                            <div key={item.id} className="flex items-center space-x-4">
                                                                <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-md" />
                                                                <div className="flex-1 min-w-0">
                                                                    <h4 className="text-sm font-medium text-gray-900 truncate">{item.name}</h4>
                                                                    <p className="text-sm text-gray-500">{item.quantity} x ${item.price}</p>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <div className="pt-4 border-t border-gray-100">
                                                        <Link
                                                            to="/cart"
                                                            className="block w-full text-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                                                            onClick={() => setIsCartOpen(false)}
                                                        >
                                                            View Cart & Checkout
                                                        </Link>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <Link to="/profile" className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-semibold text-sm hover:ring-2 hover:ring-offset-2 hover:ring-primary transition-all">
                            S
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-primary focus:outline-none"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-4 space-y-2">
                            <form onSubmit={handleSearch} className="mb-4 relative">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                                <button type="submit" className="absolute right-3 top-2.5 text-gray-400">
                                    <Search className="w-5 h-5" />
                                </button>
                            </form>
                            <Link to="/" className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md" onClick={() => setIsOpen(false)}>Home</Link>
                            <Link to="/shop" className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md" onClick={() => setIsOpen(false)}>Shop</Link>
                            <Link to="/new-arrivals" className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md" onClick={() => setIsOpen(false)}>New Arrivals</Link>
                            <Link to="/lookbook" className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md" onClick={() => setIsOpen(false)}>Look Book</Link>
                            <Link to="/about" className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md" onClick={() => setIsOpen(false)}>About</Link>
                            <div className="flex items-center space-x-4 pt-4 border-t border-gray-100">
                                <Link to="/cart" className="flex items-center text-gray-600 hover:text-primary" onClick={() => setIsOpen(false)}>
                                    <ShoppingCart className="w-5 h-5 mr-2" /> Cart ({totalItems})
                                </Link>
                                <Link to="/profile" className="flex items-center text-gray-600 hover:text-primary" onClick={() => setIsOpen(false)}>
                                    <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold mr-2">
                                        S
                                    </div>
                                    Profile
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
