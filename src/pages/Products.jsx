import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import WhatsAppButton from '../components/common/WhatsAppButton';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, MessageSquare, Star } from 'lucide-react';

const allProducts = [
    { id: 1, name: 'HP Pavilion 15', category: 'Laptops', price: '₹54,990', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=400', rating: 4.8 },
    { id: 2, name: 'Dell Inspiron 14', category: 'Laptops', price: '₹62,400', image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=400', rating: 4.7 },
    { id: 3, name: 'Canon Pixma G3010', category: 'Printers', price: '₹12,450', image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=400', rating: 4.7 },
    { id: 4, name: 'Epson EcoTank L3210', category: 'Printers', price: '₹11,800', image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=800', rating: 4.6 },
    { id: 5, name: 'Hikvision 2MP Camera', category: 'Security', price: '₹2,400', image: 'https://images.unsplash.com/photo-1557597774-9d2739f85a76?q=80&w=400', rating: 4.9 },
    { id: 6, name: 'Logitech G502 Mouse', category: 'Accessories', price: '₹4,500', image: 'https://images.unsplash.com/photo-1527814050087-37a3c71ee91f?q=80&w=400', rating: 4.8 },
    { id: 7, name: 'TP-Link Archer C6', category: 'Networking', price: '₹2,800', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=400', rating: 4.5 },
    { id: 8, name: 'Crucial 16GB RAM', category: 'Accessories', price: '₹3,200', image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=400', rating: 4.8 },
];

const categories = ['All', 'Laptops', 'Printers', 'Security', 'Accessories', 'Networking'];

const Products = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = allProducts.filter(p =>
        (activeCategory === 'All' || p.category === activeCategory) &&
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-accent-muted">
            <Navbar />

            {/* Page Header */}
            <div className="bg-primary pt-32 pb-20 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl text-white font-bold mb-4">Our Products</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Browse our wide range of high-quality electronics and IT equipment. From powerful laptops to reliable security systems.
                    </p>
                </div>
            </div>

            <div className="section-container">
                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 -mt-10 bg-white p-6 rounded-2xl shadow-xl">
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat
                                    ? 'bg-secondary text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <AnimatePresence mode='popLayout'>
                        {filteredProducts.map((product) => (
                            <motion.div
                                layout
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group border border-gray-100"
                            >
                                <div className="relative h-56 overflow-hidden">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute top-3 right-3 bg-white/90 px-2 py-1 rounded-lg text-xs font-bold flex items-center shadow-sm">
                                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500 mr-1" />
                                        {product.rating}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <span className="text-secondary text-xs font-bold uppercase tracking-wider">{product.category}</span>
                                    <h4 className="text-lg font-bold text-primary mt-1 mb-3 line-clamp-1">{product.name}</h4>
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-xl font-bold text-primary">{product.price}</span>
                                    </div>
                                    <a
                                        href={`https://wa.me/917703000392?text=Inquiry about ${product.name}`}
                                        target="_blank"
                                        className="w-full flex items-center justify-center py-3 px-4 rounded-xl font-bold text-sm bg-accent-muted text-primary hover:bg-secondary hover:text-white transition-all gap-2"
                                    >
                                        <MessageSquare className="w-4 h-4" />
                                        WhatsApp Inquiry
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20">
                        <h4 className="text-xl text-gray-500">No products found matching your criteria.</h4>
                    </div>
                )}
            </div>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default Products;
