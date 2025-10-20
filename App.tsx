
import React, { useState, createContext, useCallback, useEffect, useContext } from 'react';
import { Product, CartItem, View, User } from './types';
import { Header } from './components/Header';
import { ProductList } from './components/ProductList';
import { ProductDetail } from './components/ProductDetail';
import { CartView } from './components/CartView';
import { ChatAssistant } from './components/ChatAssistant';
import { PRODUCTS } from './constants';

// --- Auth Context ---
interface IAuthContext {
    currentUser: User | null;
    login: (username: string, password:string) => boolean;
    logout: () => void;
}

export const AuthContext = createContext<IAuthContext>({
    currentUser: null,
    login: () => false,
    logout: () => {},
});

// --- Cart Context ---
interface ICartContext {
    cartItems: CartItem[];
    addToCart: (product: Product, quantity?: number) => void;
    removeFromCart: (productId: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
}

export const CartContext = createContext<ICartContext>({
    cartItems: [],
    addToCart: () => {},
    removeFromCart: () => {},
    updateQuantity: () => {},
});


// --- Login Page Component ---
const LoginPage: React.FC = () => {
    const { login } = useContext(AuthContext);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const success = login(username, password);
        if (!success) {
            setError('Invalid username or password.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="bg-surface p-8 rounded-lg shadow-xl w-full max-w-sm">
                <div className="flex justify-center mb-6">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 2a8 8 0 00-8 8c0 2.21 1.79 4 4 4 .55 0 1 .45 1 1s-.45 1-1 1H4a2 2 0 00-2 2c0 1.1.9 2 2 2h12a2 2 0 002-2c0-1.1-.9-2-2-2h-2c-.55 0-1-.45-1-1s.45-1 1-1c2.21 0 4-1.79 4-4a8 8 0 00-8-8zm0 2c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6 2.69-6 6-6z" />
                        <path d="M10 12c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                    </svg>
                </div>
                <h1 className="text-2xl font-bold text-center text-primary-dark mb-6">Welcome to FarmFresh</h1>
                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="username">Username</label>
                        <input value={username} onChange={e => setUsername(e.target.value)} type="text" id="username" className="shadow appearance-none border rounded w-full py-2 px-3 text-text-primary bg-surface leading-tight focus:outline-none focus:shadow-outline" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="password">Password</label>
                        <input value={password} onChange={e => setPassword(e.target.value)} type="password" id="password" className="shadow appearance-none border rounded w-full py-2 px-3 text-text-primary bg-surface mb-3 leading-tight focus:outline-none focus:shadow-outline" />
                    </div>
                    {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
                    <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors">Sign In</button>
                    <div className="mt-4 text-xs text-text-secondary text-center space-y-1">
                        <p className="font-semibold">Demo Credentials:</p>
                        <p><span className="font-bold">Buyer:</span> buyer001 / 123</p>
                        <p><span className="font-bold">Seller:</span> seller001 / 123</p>
                    </div>
                </form>
            </div>
        </div>
    );
};


// --- Product Form Component ---
type ProductFormData = Omit<Product, 'id' | 'rating' | 'reviews'>;

interface ProductFormProps {
    product: Product | null;
    onSave: (data: ProductFormData) => void;
    onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSave, onCancel }) => {
    const [formData, setFormData] = useState<ProductFormData>({
        name: '',
        price: 0,
        description: '',
        image: '',
        category: '',
        farmer: '',
    });

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name,
                price: product.price,
                description: product.description,
                image: product.image,
                category: product.category,
                farmer: product.farmer,
            });
        } else {
             setFormData({ name: '', price: 0, description: '', image: '', category: '', farmer: '' });
        }
    }, [product]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-surface rounded-lg shadow-xl w-full max-w-2xl">
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <h2 className="text-2xl font-bold text-primary-dark mb-6">{product ? 'Edit Product' : 'Add New Product'}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-text-secondary">Product Name</label>
                                <input type="text" name="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary">Price</label>
                                <input type="number" name="price" step="0.01" value={formData.price} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary">Category</label>
                                <input type="text" name="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                            </div>
                             <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-text-secondary">Farmer/Brand</label>
                                <input type="text" name="farmer" value={formData.farmer} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                            </div>
                             <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-text-secondary">Image URL</label>
                                <input type="text" name="image" value={formData.image} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                            </div>
                             <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-text-secondary">Description</label>
                                <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-3 flex justify-end space-x-3 rounded-b-lg">
                        <button type="button" onClick={onCancel} className="bg-gray-200 text-text-secondary font-semibold px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                        <button type="submit" className="bg-primary text-white font-semibold px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- Seller Dashboard Component ---
const SellerDashboard: React.FC<{
    products: Product[];
    removeProduct: (productId: number) => void;
    onAddClick: () => void;
    onEditClick: (product: Product) => void;
}> = ({ products, removeProduct, onAddClick, onEditClick }) => {

    const ProductRow: React.FC<{product: Product}> = ({product}) => (
        <tr className="border-b hover:bg-primary-light">
            <td className="p-3"><img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded"/></td>
            <td className="p-3 font-semibold">{product.name}</td>
            <td className="p-3">${product.price.toFixed(2)}</td>
            <td className="p-3 hidden sm:table-cell">{product.category}</td>
            <td className="p-3 hidden md:table-cell">{product.farmer}</td>
            <td className="p-3">
                <button onClick={() => onEditClick(product)} className="text-blue-600 hover:underline mr-4">Edit</button>
                <button onClick={() => removeProduct(product.id)} className="text-red-600 hover:underline">Delete</button>
            </td>
        </tr>
    );

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
             <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-extrabold text-primary-dark">Your Products</h1>
                <button onClick={onAddClick} className="bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-dark transition-colors">
                    + Add Product
                </button>
            </div>
            <div className="bg-surface rounded-lg shadow-lg overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3">Image</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Price</th>
                            <th className="p-3 hidden sm:table-cell">Category</th>
                            <th className="p-3 hidden md:table-cell">Farmer</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => <ProductRow key={p.id} product={p} />)}
                    </tbody>
                </table>
                 {products.length === 0 && <p className="p-6 text-center text-text-secondary">You haven't added any products yet.</p>}
            </div>
        </div>
    );
};


const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(() => {
        try {
            const storedUser = sessionStorage.getItem('farmfresh-user');
            return storedUser ? JSON.parse(storedUser) : null;
        } catch (e) { return null; }
    });

    const [view, setView] = useState<View>('list');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        try {
            const storedCart = localStorage.getItem('farmfresh-cart');
            return storedCart ? JSON.parse(storedCart) : [];
        } catch(e) { return []; }
    });

    const [products, setProducts] = useState<Product[]>(() => {
        try {
            const storedProducts = localStorage.getItem('farmfresh-products');
            if (storedProducts) {
                return JSON.parse(storedProducts);
            }
            // If no products in storage, initialize with default and save
            localStorage.setItem('farmfresh-products', JSON.stringify(PRODUCTS));
            return PRODUCTS;
        } catch(e) { 
            return PRODUCTS; 
        }
    });

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    
    // --- Persistence Effects ---
    useEffect(() => {
        localStorage.setItem('farmfresh-cart', JSON.stringify(cartItems));
    }, [cartItems]);

     useEffect(() => {
        localStorage.setItem('farmfresh-products', JSON.stringify(products));
    }, [products]);

    useEffect(() => {
        if (currentUser) {
            sessionStorage.setItem('farmfresh-user', JSON.stringify(currentUser));
        } else {
            sessionStorage.removeItem('farmfresh-user');
        }
    }, [currentUser]);
    
    // --- Auth Handlers ---
    const login = (username: string, password: string): boolean => {
        if (username.toLowerCase() === 'buyer001' && password === '123') {
            setCurrentUser({ username, role: 'buyer' });
            return true;
        }
        if (username.toLowerCase() === 'seller001' && password === '123') {
            setCurrentUser({ username, role: 'seller' });
            return true;
        }
        return false;
    };
    const logout = () => setCurrentUser(null);

    // --- Product Handlers ---
    const addProduct = useCallback((newProductData: ProductFormData) => {
        const newProduct: Product = {
            ...newProductData,
            id: Date.now(),
            rating: 0,
            reviews: 0,
        };
        setProducts(prev => [...prev, newProduct]);
    }, []);

    const updateProduct = useCallback((updatedProduct: Product) => {
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    }, []);

    const removeProduct = useCallback((productId: number) => {
        if(window.confirm('Are you sure you want to delete this product?')) {
            setProducts(prev => prev.filter(p => p.id !== productId));
        }
    }, []);

    // --- Modal Handlers ---
    const handleAddProductClick = () => {
        setEditingProduct(null);
        setIsFormOpen(true);
    };

    const handleEditProductClick = (product: Product) => {
        setEditingProduct(product);
        setIsFormOpen(true);
    };

    const handleFormCancel = () => {
        setIsFormOpen(false);
        setEditingProduct(null);
    };

    const handleFormSave = (formData: ProductFormData) => {
        if (editingProduct) {
            updateProduct({
                ...editingProduct, // Keeps original id, rating, reviews
                ...formData,      // Overwrites with new form data
            });
        } else {
            addProduct(formData);
        }
        setIsFormOpen(false);
        setEditingProduct(null);
    };


    // --- View Handlers ---
    const handleProductClick = (product: Product) => {
        setSelectedProduct(product);
        setView('detail');
    };

    const handleBackToList = () => {
        setSelectedProduct(null);
        setView('list');
    };

    const handleShowCart = () => setView('cart');
    const handleCloseCart = () => setView(selectedProduct ? 'detail' : 'list');
    
    // --- Cart Handlers ---
    const addToCart = useCallback((product: Product, quantity: number = 1) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);
            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prevItems, { ...product, quantity }];
        });
        alert(`${quantity} x ${product.name} added to cart!`);
    }, []);

    const removeFromCart = useCallback((productId: number) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    }, []);

    const updateQuantity = useCallback((productId: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === productId ? { ...item, quantity } : item
            )
        );
    }, [removeFromCart]);
    
    // --- RENDER LOGIC ---
    if (!currentUser) {
        return <AuthContext.Provider value={{ currentUser, login, logout }}><LoginPage /></AuthContext.Provider>;
    }
    
    const renderBuyerView = () => {
        switch (view) {
            case 'detail':
                return selectedProduct && <ProductDetail product={selectedProduct} onBack={handleBackToList} />;
            case 'list':
            default:
                return <ProductList products={products} onProductClick={handleProductClick} />;
        }
    };

    return (
        <AuthContext.Provider value={{ currentUser, login, logout }}>
            <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity }}>
                <div className="min-h-screen flex flex-col">
                    <Header onCartClick={handleShowCart} onLogoClick={handleBackToList} />
                    <main className="flex-grow">
                        {currentUser.role === 'buyer' 
                            ? renderBuyerView() 
                            : <SellerDashboard 
                                products={products} 
                                removeProduct={removeProduct}
                                onAddClick={handleAddProductClick}
                                onEditClick={handleEditProductClick}
                               />
                        }
                    </main>
                    {isFormOpen && <ProductForm product={editingProduct} onSave={handleFormSave} onCancel={handleFormCancel} />}
                    {currentUser.role === 'buyer' && view === 'cart' && <CartView onClose={handleCloseCart} />}
                    {currentUser.role === 'buyer' && <ChatAssistant />}
                    <footer className="bg-primary-dark text-primary-light text-center p-4">
                        <p>&copy; {new Date().getFullYear()} FarmFresh Marketplace. All rights reserved.</p>
                    </footer>
                </div>
            </CartContext.Provider>
        </AuthContext.Provider>
    );
};

export default App;
