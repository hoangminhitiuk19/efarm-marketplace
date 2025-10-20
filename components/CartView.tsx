
import React, { useContext } from 'react';
import { CartContext } from '../App';
import { CartItem } from '../types';

export const CartView: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 5.00 : 0;
    const total = subtotal + shipping;

    const CartLineItem: React.FC<{ item: CartItem }> = ({ item }) => (
        <div className="flex items-center py-4 border-b">
            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
            <div className="flex-grow ml-4">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-text-secondary text-sm">from {item.farmer}</p>
                <p className="text-primary font-bold mt-1">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center space-x-3">
                <div className="flex items-center border border-gray-300 rounded-lg">
                    <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="px-2 py-1 text-sm">-</button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-sm">+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">&times;</button>
            </div>
            <div className="w-24 text-right font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    );


    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
            <div className="bg-background w-full max-w-lg h-full shadow-xl flex flex-col">
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 className="text-2xl font-bold">Your Cart</h2>
                    <button onClick={onClose} className="text-2xl">&times;</button>
                </div>

                {cartItems.length === 0 ? (
                    <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
                        <p className="text-lg text-text-secondary">Your cart is empty.</p>
                        <button onClick={onClose} className="mt-4 bg-primary text-white font-semibold px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors">
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex-grow overflow-y-auto p-6">
                            {cartItems.map(item => <CartLineItem key={item.id} item={item} />)}
                        </div>
                        <div className="p-6 border-t bg-surface">
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span>${shipping.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between font-bold text-xl">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>
                            <button className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-dark transition-colors">
                                Proceed to Checkout
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
