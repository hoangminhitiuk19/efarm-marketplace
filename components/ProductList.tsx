import React, { useContext } from 'react';
import { Product } from '../types';
import { CartContext } from '../App';

interface ProductCardProps {
    product: Product;
    onProductClick: (product: Product) => void;
    onAddToCart: (product: Product) => void;
}

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);


const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick, onAddToCart }) => {
    return (
        <div className="bg-surface rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div className="relative cursor-pointer" onClick={() => onProductClick(product)}>
                <img className="w-full h-56 object-cover" src={product.image} alt={product.name} />
                <div className="absolute top-0 right-0 bg-accent text-white px-2 py-1 m-2 rounded-md text-sm font-semibold">{product.category}</div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-text-primary mb-1 cursor-pointer hover:text-primary" onClick={() => onProductClick(product)}>{product.name}</h3>
                <p className="text-sm text-text-secondary mb-3">from {product.farmer}</p>
                <div className="flex items-center mb-4">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                           <StarIcon key={i} className={`h-5 w-5 ${i < Math.round(product.rating) ? 'text-accent' : 'text-gray-300'}`} />
                        ))}
                    </div>
                    <span className="text-sm text-text-secondary ml-2">({product.reviews} reviews)</span>
                </div>
                <div className="mt-auto flex justify-between items-center">
                    <p className="text-xl font-bold text-primary-dark">${product.price.toFixed(2)}</p>
                    <button 
                        onClick={() => onAddToCart(product)}
                        className="bg-primary text-white font-semibold px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-dark focus:ring-opacity-50"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

interface ProductListProps {
    onProductClick: (product: Product) => void;
    products: Product[];
}

export const ProductList: React.FC<ProductListProps> = ({ onProductClick, products }) => {
    const { addToCart } = useContext(CartContext);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-extrabold text-center text-primary-dark mb-4">Fresh From The Farm</h1>
            <p className="text-center text-lg text-text-secondary mb-12 max-w-2xl mx-auto">Discover the best local produce, artisanal goods, and more, delivered right to your door.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {products.map(product => (
                    <ProductCard 
                        key={product.id} 
                        product={product} 
                        onProductClick={onProductClick}
                        onAddToCart={addToCart}
                    />
                ))}
            </div>
        </div>
    );
};
