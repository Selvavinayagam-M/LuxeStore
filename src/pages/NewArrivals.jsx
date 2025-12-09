import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const NewArrivals = () => {
    const newProducts = products.filter(product => product.isNew);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">New Arrivals</h1>
            <p className="text-gray-500 mb-8">Check out our latest collection.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 xl:gap-x-8">
                {newProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default NewArrivals;
