import React, { useState, useContext } from 'react';
import { Product } from '../types';
import { CartContext } from '../App';

interface ProductDetailProps {
    product: Product;
    onBack: () => void;
}

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);


export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useContext(CartContext);

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
             <button onClick={onBack} className="mb-8 text-primary font-semibold hover:text-primary-dark transition-colors">&larr; Back to all products</button>
            <div className="bg-surface rounded-lg shadow-xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <img className="w-full h-full object-cover" src={product.image} alt={product.name} />
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                        <span className="text-sm font-semibold text-primary uppercase">{product.category}</span>
                        <h1 className="text-4xl font-bold text-text-primary my-2">{product.name}</h1>
                        <p className="text-lg text-text-secondary mb-4">From {product.farmer}</p>
                        
                        <div className="flex items-center mb-4">
                            <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                   <StarIcon key={i} className={`h-5 w-5 ${i < Math.round(product.rating) ? 'text-accent' : 'text-gray-300'}`} />
                                ))}
                            </div>
                            <span className="text-sm text-text-secondary ml-2">({product.reviews} reviews)</span>
                        </div>
                        
                        <p className="text-text-secondary leading-relaxed mb-6">{product.description}</p>
                        
                        <p className="text-4xl font-extrabold text-primary-dark mb-6">${product.price.toFixed(2)}</p>

                        <div className="flex items-center space-x-4 mb-6">
                            <label htmlFor="quantity" className="font-semibold">Quantity:</label>
                            <div className="flex items-center border border-gray-300 rounded-lg">
                                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-1 text-lg font-bold text-text-primary">-</button>
                                <input 
                                    type="number" 
                                    id="quantity"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                    className="w-12 text-center border-l border-r border-gray-300 focus:outline-none bg-surface text-text-primary"
                                />
                                <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-1 text-lg font-bold text-text-primary">+</button>
                            </div>
                        </div>

                        <button 
                            onClick={handleAddToCart}
                            className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-primary-dark transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-dark focus:ring-opacity-50"
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
