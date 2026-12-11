import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import {
    Utensils,
    Plus,
    Minus,
    ShoppingBag,
    Clock,
    CheckCircle2,
    XCircle,
    ChevronRight,
    Search,
    Filter,
    ArrowRight,
    Terminal,
    Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Canteen = () => {
    const { user } = useAuth();
    const [menu, setMenu] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState([]);
    const [activeTab, setActiveTab] = useState('menu'); // 'menu' or 'orders'
    const [status, setStatus] = useState({ type: '', message: '' });
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [showAddItemModal, setShowAddItemModal] = useState(false);
    const [newItem, setNewItem] = useState({ name: '', price: '', category: 'Snacks' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const API_URL = 'http://localhost:5000/api/v1/canteen';

    useEffect(() => {
        fetchMenu();
        fetchOrders();
    }, []);

    const fetchMenu = async () => {
        try {
            const res = await axios.get(`${API_URL}/menu`);
            setMenu(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching menu', err);
            setLoading(false);
        }
    };

    const fetchOrders = async () => {
        try {
            const res = await axios.get(`${API_URL}/orders`);
            setOrders(res.data.data);
        } catch (err) {
            console.error('Error fetching orders', err);
        }
    };

    const addToCart = (item) => {
        const existingItem = cart.find(i => i._id === item._id);
        if (existingItem) {
            setCart(cart.map(i => i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i));
        } else {
            setCart([...cart, { ...item, quantity: 1 }]);
        }
        setStatus({ type: 'success', message: `${item.name} added to cart!` });
        setTimeout(() => setStatus({ type: '', message: '' }), 2000);
    };

    const removeFromCart = (itemId) => {
        const existingItem = cart.find(i => i._id === itemId);
        if (existingItem.quantity > 1) {
            setCart(cart.map(i => i._id === itemId ? { ...i, quantity: i.quantity - 1 } : i));
        } else {
            setCart(cart.filter(i => i._id !== itemId));
        }
    };

    const clearCart = () => setCart([]);

    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    const placeOrder = async () => {
        if (cart.length === 0) return;
        try {
            const orderData = {
                items: cart.map(item => ({
                    foodItem: item._id,
                    quantity: item.quantity,
                    price: item.price
                })),
                totalAmount: cartTotal
            };
            await axios.post(`${API_URL}/orders`, orderData);
            setCart([]);
            setActiveTab('orders');
            fetchOrders();
            setStatus({ type: 'success', message: 'Order placed successfully!' });
            setTimeout(() => setStatus({ type: '', message: '' }), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: err.response?.data?.error || 'Failed to place order' });
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            await axios.put(`${API_URL}/orders/${orderId}`, { status: newStatus });
            fetchOrders();
            setStatus({ type: 'success', message: `Order marked as ${newStatus}` });
            setTimeout(() => setStatus({ type: '', message: '' }), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: 'Failed to update status' });
        }
    };

    const handleAddItem = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await axios.post(`${API_URL}/menu`, newItem);
            setNewItem({ name: '', price: '', category: 'Snacks' });
            setShowAddItemModal(false);
            fetchMenu();
            setStatus({ type: 'success', message: 'New item added to menu' });
            setTimeout(() => setStatus({ type: '', message: '' }), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: 'Failed to add item' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteItem = async (itemId) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;
        try {
            await axios.delete(`${API_URL}/menu/${itemId}`);
            fetchMenu();
            setStatus({ type: 'success', message: 'Item removed from menu' });
            setTimeout(() => setStatus({ type: '', message: '' }), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: 'Failed to delete item' });
        }
    };

    const handleToggleAvailability = async (itemId) => {
        try {
            await axios.put(`${API_URL}/menu/${itemId}/toggle`);
            fetchMenu();
            setStatus({ type: 'success', message: 'Availability updated' });
            setTimeout(() => setStatus({ type: '', message: '' }), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: 'Failed to update availability' });
        }
    };

    const categories = ['All', ...new Set(menu.map(item => item.category))];
    const filteredMenu = menu.filter(item =>
        (selectedCategory === 'All' || item.category === selectedCategory) &&
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'bg-amber-100 text-amber-700 ring-amber-200';
            case 'Preparing': return 'bg-blue-100 text-blue-700 ring-blue-200';
            case 'Ready': return 'bg-emerald-100 text-emerald-700 ring-emerald-200';
            case 'Completed': return 'bg-slate-100 text-slate-700 ring-slate-200';
            case 'Cancelled': return 'bg-rose-100 text-rose-700 ring-rose-200';
            default: return 'bg-slate-100 text-slate-400';
        }
    };

    return (
        <div className="space-y-10 animate-in fade-in duration-700">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-tight">
                        Canteen <span className="text-primary-600">Ordering</span>
                    </h1>
                    <p className="text-slate-500 font-medium tracking-wide mt-2">
                        Browse the digital menu and track your orders in real-time.
                    </p>
                </div>

                <div className="flex bg-white p-1.5 border border-slate-100 rounded-2xl shadow-sm self-start">
                    <button
                        onClick={() => setActiveTab('menu')}
                        className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'menu' ? 'bg-primary-600 text-white shadow-lg shadow-primary-200' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        Menu
                    </button>
                    {(user.role === 'admin' || user.role === 'staff' || user.role === 'canteen') && (
                        <button
                            onClick={() => setActiveTab('orders')}
                            className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'orders' ? 'bg-primary-600 text-white shadow-lg shadow-primary-200' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            All Orders
                        </button>
                    )}
                    {user.role === 'student' && (
                        <button
                            onClick={() => setActiveTab('orders')}
                            className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'orders' ? 'bg-primary-600 text-white shadow-lg shadow-primary-200' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            My Orders
                        </button>
                    )}
                </div>

                {(user.role === 'admin' || user.role === 'canteen') && (
                    <button
                        onClick={() => setShowAddItemModal(true)}
                        className="flex items-center space-x-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-all shadow-lg active:scale-95"
                    >
                        <Plus size={20} />
                        <span>Add Dish</span>
                    </button>
                )}
            </header>

            <AnimatePresence>
                {status.message && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`p-4 rounded-2xl border-2 flex items-center space-x-3 fixed top-10 right-10 z-50 shadow-2xl ${status.type === 'success' ? 'bg-white border-emerald-100 text-emerald-700' : 'bg-white border-rose-100 text-rose-700'
                            }`}
                    >
                        {status.type === 'success' ? <CheckCircle2 size={20} className="text-emerald-500" /> : <XCircle size={20} className="text-rose-500" />}
                        <span className="font-bold">{status.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {activeTab === 'menu' ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Left: Menu */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search for dishes..."
                                    className="w-full pl-14 pr-6 py-4 bg-white border border-slate-100 rounded-2xl font-bold text-slate-700 shadow-sm focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="flex bg-white p-1.5 border border-slate-100 rounded-2xl shadow-sm overflow-x-auto">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-5 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-slate-100 text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {loading ? (
                                Array(4).fill(0).map((_, i) => (
                                    <div key={i} className="h-48 bg-slate-100 animate-pulse rounded-3xl"></div>
                                ))
                            ) : filteredMenu.map(item => (
                                <Card key={item._id} className="group hover:-translate-y-2 transition-all hover:shadow-2xl hover:shadow-primary-100 border-none relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 -mr-16 -mt-16 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="flex justify-between items-start mb-4 relative z-10">
                                        <div>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-primary-500 bg-primary-50 px-2.5 py-1 rounded-full">{item.category}</span>
                                            <h3 className="text-xl font-black text-slate-800 mt-2">{item.name}</h3>
                                            <p className="text-slate-500 font-bold text-sm mt-1">₹{item.price}</p>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary-600 group-hover:text-white transition-all shadow-sm">
                                                <Utensils size={24} />
                                            </div>
                                            {(user.role === 'admin' || user.role === 'canteen') && (
                                                <button
                                                    onClick={() => handleDeleteItem(item._id)}
                                                    className="p-2 text-rose-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    {(user.role === 'admin' || user.role === 'canteen') ? (
                                        <button
                                            onClick={() => handleToggleAvailability(item._id)}
                                            className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2 ${item.availability
                                                ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                                                : 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                                                }`}
                                        >
                                            {item.availability ? (
                                                <>
                                                    <CheckCircle2 size={16} />
                                                    <span>Available</span>
                                                </>
                                            ) : (
                                                <>
                                                    <XCircle size={16} />
                                                    <span>Out of Stock</span>
                                                </>
                                            )}
                                        </button>
                                    ) : (
                                        <button
                                            disabled={!item.availability}
                                            onClick={() => addToCart(item)}
                                            className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2 ${item.availability
                                                ? 'bg-slate-900 text-white hover:bg-black'
                                                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                }`}
                                        >
                                            {item.availability ? (
                                                <>
                                                    <Plus size={16} />
                                                    <span>Add to Plate</span>
                                                </>
                                            ) : (
                                                <span>Sold Out</span>
                                            )}
                                        </button>
                                    )}
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Right: Plate (Cart) */}
                    <div className="space-y-6">
                        <Card title="Current Plate" className="sticky top-10 border-none shadow-2xl shadow-slate-200/50">
                            <div className="space-y-6">
                                {cart.length > 0 ? (
                                    <>
                                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                                            {cart.map(item => (
                                                <div key={item._id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group">
                                                    <div className="flex-1">
                                                        <h4 className="font-black text-slate-800 text-sm">{item.name}</h4>
                                                        <p className="text-slate-400 text-xs font-bold">₹{item.price} each</p>
                                                    </div>
                                                    <div className="flex items-center space-x-3 bg-white p-1 rounded-xl shadow-sm border border-slate-100">
                                                        <button onClick={() => removeFromCart(item._id)} className="p-1 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-rose-500 transition-all"><Minus size={14} /></button>
                                                        <span className="font-black text-slate-800 text-xs w-4 text-center">{item.quantity}</span>
                                                        <button onClick={() => addToCart(item)} className="p-1 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-emerald-500 transition-all"><Plus size={14} /></button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="space-y-4 pt-4 border-t-2 border-dashed border-slate-100">
                                            <div className="flex justify-between items-center px-2">
                                                <span className="font-bold text-slate-400 uppercase text-[10px] tracking-widest">Total Amount</span>
                                                <span className="font-black text-slate-900 text-2xl tracking-tighter">₹{cartTotal}</span>
                                            </div>
                                            <button
                                                onClick={placeOrder}
                                                className="w-full py-5 bg-primary-600 text-white rounded-2xl font-black shadow-lg shadow-primary-200 hover:bg-primary-700 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center space-x-3"
                                            >
                                                <ShoppingBag size={20} />
                                                <span>Place Order</span>
                                            </button>
                                            <button onClick={clearCart} className="w-full py-3 text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-rose-400 transition-all">
                                                Empty Plate
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-center py-16 opacity-30 grayscale">
                                        <ShoppingBag size={48} className="mx-auto mb-4 text-slate-300" />
                                        <p className="font-bold text-slate-400">Your plate is empty</p>
                                    </div>
                                )}
                            </div>
                        </Card>
                    </div>
                </div>
            ) : (
                /* Orders Tab */
                <div className="grid grid-cols-1 gap-8">
                    {orders.length > 0 ? (
                        orders.map(order => (
                            <Card key={order._id} className="border-none shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all group p-0">
                                <div className="flex flex-col md:flex-row">
                                    <div className={`w-full md:w-4 flex flex-col items-center justify-center rounded-l-3xl mb-4 md:mb-0 ${order.status === 'Completed' ? 'bg-emerald-500' :
                                        order.status === 'Cancelled' ? 'bg-rose-500' : 'bg-primary-500'
                                        }`}></div>

                                    <div className="flex-1 p-8 space-y-6">
                                        <div className="flex flex-wrap items-center justify-between gap-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center space-x-3">
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Order ID: #{order._id.slice(-6)}</span>
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ring-1 ${getStatusColor(order.status)}`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                                <h3 className="text-xl font-black text-slate-800">
                                                    {order.items.map(i => `${i.quantity}x ${i.foodItem.name}`).join(', ')}
                                                </h3>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-black text-slate-900 tracking-tighter">₹{order.totalAmount}</p>
                                                <div className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">
                                                    <Clock size={12} />
                                                    <span>{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {new Date(order.createdAt).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Admin/Canteen Actions */}
                                        {(user.role === 'admin' || user.role === 'staff' || user.role === 'canteen') && (
                                            <div className="pt-6 border-t border-slate-50 flex flex-wrap gap-3">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 w-full mb-1">Kitchen Controls</span>
                                                <button onClick={() => updateStatus(order._id, 'Preparing')} className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-black hover:bg-blue-100 transition-all">Prepare</button>
                                                <button onClick={() => updateStatus(order._id, 'Ready')} className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-black hover:bg-emerald-100 transition-all">Ready</button>
                                                <button onClick={() => updateStatus(order._id, 'Completed')} className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-black hover:bg-black transition-all">Complete</button>
                                                <button onClick={() => updateStatus(order._id, 'Cancelled')} className="px-4 py-2 bg-rose-50 text-rose-600 rounded-xl text-xs font-black hover:bg-rose-100 transition-all">Cancel</button>

                                                <div className="ml-auto flex items-center space-x-2 bg-slate-50 px-4 py-2 rounded-xl">
                                                    <User size={14} className="text-slate-400" />
                                                    <span className="text-xs font-black text-slate-600 tracking-tight">{order.studentId.name} ({order.studentId.email})</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        ))
                    ) : (
                        <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-100">
                            <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-200 grayscale opacity-40">
                                <Terminal size={40} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-800">No orders found</h3>
                            <p className="text-slate-400 font-medium mt-2 max-w-sm mx-auto">
                                You haven't placed any orders yet. Head over to the menu to grab some food!
                            </p>
                        </div>
                    )}
                </div>
            )}
            {/* Add Dish Modal */}
            <AnimatePresence>
                {showAddItemModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
                        >
                            <div className="p-8 border-b border-slate-50">
                                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Add New Dish</h2>
                                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Populate your digital menu</p>
                            </div>

                            <form onSubmit={handleAddItem} className="p-8 space-y-6">
                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Dish Name</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="e.g. Masala Dosa"
                                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                                            value={newItem.name}
                                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Price (₹)</label>
                                            <input
                                                required
                                                type="number"
                                                placeholder="0"
                                                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                                                value={newItem.price}
                                                onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Category</label>
                                            <select
                                                required
                                                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-primary-500 transition-all outline-none appearance-none"
                                                value={newItem.category}
                                                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                                            >
                                                <option value="Snacks">Snacks</option>
                                                <option value="Beverages">Beverages</option>
                                                <option value="Main Course">Main Course</option>
                                                <option value="Desserts">Desserts</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowAddItemModal(false)}
                                        className="flex-1 py-4 bg-slate-50 text-slate-400 rounded-2xl font-black hover:bg-slate-100 transition-all uppercase tracking-widest text-xs"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex-2 py-4 bg-primary-600 text-white rounded-2xl font-black shadow-lg shadow-primary-200 hover:bg-primary-700 transition-all flex items-center justify-center space-x-2 px-8 uppercase tracking-widest text-xs"
                                    >
                                        {isSubmitting ? (
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        ) : (
                                            <>
                                                <Plus size={18} />
                                                <span>Add to Menu</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Canteen;
