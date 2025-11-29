import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import { ArrowRight } from 'lucide-react';

// All product images are from Unsplash - Free to use under Unsplash License
// Unsplash License: https://unsplash.com/license
const products = [
  {
    id: 1,
    name: 'Classic White Tee',
    price: 29.99,
    rating: 4,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    category: 'Men',
    isNew: true,
  },
  {
    id: 2,
    name: 'Denim Jacket',
    price: 89.99,
    rating: 5,
    reviews: 85,
    image: 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    category: 'Women',
    isNew: false,
  },
  {
    id: 3,
    name: 'Summer Dress',
    price: 59.99,
    rating: 4,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    category: 'Women',
    isNew: true,
  },
  {
    id: 4,
    name: 'Leather Sneakers',
    price: 129.99,
    rating: 5,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    category: 'Footwear',
    isNew: false,
  },
  {
    id: 5,
    name: 'Smart Watch',
    price: 199.99,
    rating: 4,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    category: 'Accessories',
    isNew: true,
  },
  {
    id: 6,
    name: 'Sunglasses',
    price: 49.99,
    rating: 4,
    reviews: 34,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    category: 'Accessories',
    isNew: false,
  },
  {
    id: 7,
    name: 'Backpack',
    price: 79.99,
    rating: 5,
    reviews: 98,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    category: 'Accessories',
    isNew: false,
  },
  {
    id: 8,
    name: 'Running Shoes',
    price: 119.99,
    rating: 5,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    category: 'Footwear',
    isNew: true,
  },
];

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Featured Products</h2>
            <p className="mt-2 text-gray-500">Handpicked selection just for you.</p>
          </div>
          <a href="#" className="hidden sm:flex items-center text-primary hover:text-indigo-700 font-medium transition-colors">
            View all <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 xl:gap-x-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 sm:hidden text-center">
          <a href="#" className="inline-flex items-center text-primary hover:text-indigo-700 font-medium transition-colors">
            View all <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-indigo-900 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0">
              {/* Image from Unsplash - Free to use under Unsplash License */}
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
                  We care about the protection of your data. Read our <a href="#" className="text-white font-medium underline">Privacy Policy</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
