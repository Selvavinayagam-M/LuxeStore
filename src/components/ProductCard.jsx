import React from 'react';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
        >
            <div className="relative aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200 xl:aspect-w-7 xl:aspect-h-8 h-72">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <button className="p-3 bg-white rounded-full text-gray-900 hover:bg-primary hover:text-white transition-colors transform hover:scale-110">
                        <ShoppingCart className="w-5 h-5" />
                    </button>
                    <button className="p-3 bg-white rounded-full text-gray-900 hover:bg-primary hover:text-white transition-colors transform hover:scale-110">
                        <Eye className="w-5 h-5" />
                    </button>
                </div>
                {product.isNew && (
                    <span className="absolute top-4 left-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                        New
                    </span>
                )}
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            <a href="#">
                                <span aria-hidden="true" className="absolute inset-0" />
                                {product.name}
                            </a>
                        </h3>
                        <p className="text-sm text-gray-500">{product.category}</p>
                    </div>
                    <p className="text-lg font-bold text-primary">${product.price}</p>
                </div>
                <div className="mt-4 flex items-center">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`w-4 h-4 ${i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                    }`}
                            />
                        ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-500">({product.reviews} reviews)</span>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
