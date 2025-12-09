import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

const Home = () => {
    
    const featuredProducts = products.slice(0, 4);

    return (
        <>
            <Hero />

            {/* Featured Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Featured Products</h2>
                        <p className="mt-2 text-gray-500">Handpicked selection just for you.</p>
                    </div>
                    <Link to="/shop" className="hidden sm:flex items-center text-primary hover:text-indigo-700 font-medium transition-colors">
                        View all <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 xl:gap-x-8">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-12 sm:hidden text-center">
                    <Link to="/shop" className="inline-flex items-center text-primary hover:text-indigo-700 font-medium transition-colors">
                        View all <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="bg-indigo-900 py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative rounded-2xl overflow-hidden">
                        <div className="absolute inset-0">
                            <img
                                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80"
                                alt="Newsletter background"
                                className="w-full h-full object-cover opacity-20"
                            />
                            <div className="absolute inset-0 bg-indigo-900/60 mix-blend-multiply" />
                        </div>
                        <div className="relative py-16 px-6 sm:py-24 sm:px-12 lg:px-16 text-center">
                            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                                Get 20% Off Your First Order
                            </h2>
                            <p className="mt-4 text-lg text-indigo-100 max-w-2xl mx-auto">
                                Subscribe to our newsletter to receive exclusive offers, latest trends, and style tips directly to your inbox.
                            </p>
                            <div className="mt-8 sm:w-full sm:max-w-md mx-auto">
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <input
                                        type="email"
                                        required
                                        className="w-full px-5 py-3 placeholder-gray-500 focus:ring-2 focus:ring-offset-2 focus:ring-offset-indigo-700 focus:ring-white focus:border-white sm:max-w-xs rounded-md"
                                        placeholder="Enter your email"
                                    />
                                    <button
                                        type="submit"
                                        className="mt-3 w-full flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-500 hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-indigo-700 focus:ring-white sm:mt-0 sm:w-auto sm:shrink-0"
                                    >
                                        Subscribe
                                    </button>
                                </div>
                                <p className="mt-3 text-sm text-indigo-200">
                                    We care about the protection of your data. Read our <Link to="/privacy" className="text-white font-medium underline">Privacy Policy</Link>.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
