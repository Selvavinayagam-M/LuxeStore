import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="shrink-0 flex items-center">
                        <span className="text-2xl font-bold bg-linear-to-r from-primary to-accent bg-clip-text text-transparent cursor-pointer">
                            LuxeStore
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#" className="text-gray-600 hover:text-primary transition-colors">Home</a>
                        <a href="#" className="text-gray-600 hover:text-primary transition-colors">Shop</a>
                        <a href="#" className="text-gray-600 hover:text-primary transition-colors">New Arrivals</a>
                        <a href="#" className="text-gray-600 hover:text-primary transition-colors">About</a>
                    </div>

                    {/* Icons */}
                    <div className="hidden md:flex items-center space-x-6">
                        <button className="text-gray-600 hover:text-primary transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                        <button className="text-gray-600 hover:text-primary transition-colors relative">
                            <ShoppingCart className="w-5 h-5" />
                            <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                                2
                            </span>
                        </button>
                        <button className="text-gray-600 hover:text-primary transition-colors">
                            <User className="w-5 h-5" />
                        </button>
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
                            <a href="#" className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md">Home</a>
                            <a href="#" className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md">Shop</a>
                            <a href="#" className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md">New Arrivals</a>
                            <a href="#" className="block px-3 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-md">About</a>
                            <div className="flex items-center space-x-4 pt-4 border-t border-gray-100">
                                <button className="flex items-center text-gray-600 hover:text-primary">
                                    <Search className="w-5 h-5 mr-2" /> Search
                                </button>
                                <button className="flex items-center text-gray-600 hover:text-primary">
                                    <ShoppingCart className="w-5 h-5 mr-2" /> Cart (2)
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
