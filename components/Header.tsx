import React, { useContext } from 'react';
import { CartContext, AuthContext } from '../App';

interface HeaderProps {
    onCartClick: () => void;
    onLogoClick: () => void;
}

const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a8 8 0 00-8 8c0 2.21 1.79 4 4 4 .55 0 1 .45 1 1s-.45 1-1 1H4a2 2 0 00-2 2c0 1.1.9 2 2 2h12a2 2 0 002-2c0-1.1-.9-2-2-2h-2c-.55 0-1-.45-1-1s.45-1 1-1c2.21 0 4-1.79 4-4a8 8 0 00-8-8zm0 2c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6 2.69-6 6-6z" />
        <path d="M10 12c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
    </svg>
);

const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);


export const Header: React.FC<HeaderProps> = ({ onCartClick, onLogoClick }) => {
    const { cartItems } = useContext(CartContext);
    const { currentUser, logout } = useContext(AuthContext);
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="bg-surface shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div 
                      className="flex items-center space-x-2 cursor-pointer"
                      onClick={onLogoClick}
                    >
                        <LeafIcon />
                        <span className="text-2xl font-bold text-primary-dark">FarmFresh</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <nav className="hidden md:flex space-x-6 text-text-secondary font-medium">
                            <button onClick={onLogoClick} className="hover:text-primary transition-colors">Home</button>
                            {currentUser?.role === 'buyer' && <button onClick={onLogoClick} className="hover:text-primary transition-colors">Shop</button>}
                            <a href="#" className="hover:text-primary transition-colors cursor-not-allowed opacity-50">About</a>
                            <a href="#" className="hover:text-primary transition-colors cursor-not-allowed opacity-50">Contact</a>
                        </nav>
                        
                        {currentUser?.role === 'buyer' && (
                             <button onClick={onCartClick} className="relative text-text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-primary-light">
                                <CartIcon />
                                {totalItems > 0 && (
                                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-accent rounded-full">
                                        {totalItems}
                                    </span>
                                )}
                            </button>
                        )}
                       
                        {currentUser && (
                            <div className="flex items-center space-x-2">
                                <span className="text-text-secondary text-sm hidden sm:inline">Hi, {currentUser.username}</span>
                                <button onClick={logout} className="bg-primary text-white font-semibold px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors text-sm">
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};
