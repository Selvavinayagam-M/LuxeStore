import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="text-2xl font-bold bg-linear-to-r from-primary to-accent bg-clip-text text-transparent mb-4 block">
                            LuxeStore
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Your one-stop destination for premium fashion and lifestyle products. We believe in quality, sustainability, and style.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-6">Shop</h4>
                        <ul className="space-y-4">
                            <li><Link to="/new-arrivals" className="text-gray-500 hover:text-primary transition-colors">New Arrivals</Link></li>
                            <li><Link to="/shop" className="text-gray-500 hover:text-primary transition-colors">Best Sellers</Link></li>
                            <li><Link to="/shop" className="text-gray-500 hover:text-primary transition-colors">Sale</Link></li>
                            <li><Link to="/shop" className="text-gray-500 hover:text-primary transition-colors">Accessories</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-6">Support</h4>
                        <ul className="space-y-4">
                            <li><Link to="/contact" className="text-gray-500 hover:text-primary transition-colors">Contact Us</Link></li>
                            <li><Link to="/shipping" className="text-gray-500 hover:text-primary transition-colors">Shipping & Returns</Link></li>
                            <li><Link to="/faq" className="text-gray-500 hover:text-primary transition-colors">FAQ</Link></li>
                            <li><Link to="/privacy" className="text-gray-500 hover:text-primary transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-6">Stay Connected</h4>
                        <div className="flex space-x-4 mb-6">
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Youtube className="w-5 h-5" /></a>
                        </div>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                            <button className="absolute right-2 top-2 p-1.5 bg-primary text-white rounded-md hover:bg-indigo-700 transition-colors">
                                <Mail className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm">© 2025 LuxeStore. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/1200px-MasterCard_Logo.svg.png" alt="Mastercard" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/1200px-Visa_Inc._logo.svg.png" alt="Visa" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" alt="Paypal" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
