import React from 'react';
import { Star, ShoppingCart, Eye, Trash2, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart, removeFromCart, cartItems } = useCart();

    
    const isInCart = cartItems ? cartItems.some(item => item.id === product.id) : false;

    const handleCartClick = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (isInCart) {
            removeFromCart(product.id);
        } else {
            addToCart(product);
        }
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="group block bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col"
        >
            <div className="relative w-full h-80 overflow-hidden bg-gray-200">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {product.isNew && (
                    <span className="absolute top-4 left-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-medium z-10">
                        New
                    </span>
                )}
                {isInCart && (
                    <span className="absolute top-4 right-4 bg-green-500 text-white p-1 rounded-full shadow-lg z-10">
                        <Check className="w-4 h-4" />
                    </span>
                )}
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                            <h3 className="text-lg font-bold text-gray-900 leading-tight">
                                <Link to="/shop" className="hover:text-primary transition-colors">
                                    {product.name}
                                </Link>
                            </h3>
                        </div>
                        <p className="text-lg font-bold text-primary whitespace-nowrap ml-4">${product.price}</p>
                    </div>

                    <div className="flex items-center mb-4">
                        <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-4 h-4 ${i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                        }`}
                                />
                            ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-500">({product.reviews})</span>
                    </div>
                </div>

                <div className="mt-4 flex flex-col gap-3">
                    <button
                        onClick={handleCartClick}
                        className={`w-full py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 font-medium transition-all duration-200 ${isInCart
                            ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                            : 'bg-gray-900 text-white hover:bg-gray-800 shadow-md hover:shadow-lg'
                            }`}
                    >
                        {isInCart ? (
                            <>
                                <Trash2 size={18} />
                                <span>Remove from Cart</span>
                            </>
                        ) : (
                            <>
                                <ShoppingCart size={18} />
                                <span>Add to Cart</span>
                            </>
                        )}
                    </button>

                    <Link
                        to="/shop"
                        className="w-full py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                        <Eye size={18} />
                        <span>View Product</span>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
