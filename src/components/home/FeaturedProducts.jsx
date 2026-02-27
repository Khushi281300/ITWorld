import { Link } from 'react-router-dom';
import { ShoppingBag, Star, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const FeaturedProducts = () => {
    const products = [
        {
            id: 1,
            name: 'HP Pavilion Laptop',
            category: 'Laptops',
            price: '₹54,990',
            image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400',
            rating: 4.8
        },
        {
            id: 2,
            name: 'Canon Pixma G3010',
            category: 'Printers',
            price: '₹12,450',
            image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=800',
            rating: 4.7
        },
        {
            id: 3,
            name: 'Hikvision CCTV Kit',
            category: 'Security',
            price: '₹18,900',
            image: 'https://images.unsplash.com/photo-1557597774-9d2739f85a76?q=80&w=400',
            rating: 4.9
        },
        { id: 4, name: 'Epson EcoTank L3210', category: 'Printers', price: '₹11,800', image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=400', rating: 4.6 }
    ];

    return (
        <section className="bg-accent-muted py-24">
            <div className="section-container">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-secondary font-bold mb-2">In-Store Favorites</h2>
                        <h3 className="text-4xl">Featured <span className="text-primary">Products</span></h3>
                    </div>
                    <Link to="/products" className="text-secondary font-bold hover:underline flex items-center mt-4 md:mt-0">
                        View All Products
                        <ShoppingBag className="ml-2 w-5 h-5" />
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {products.map((product, i) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group"
                        >
                            <div className="relative overflow-hidden h-64">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center shadow-sm">
                                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                                    <span className="text-sm font-bold text-primary">{product.rating}</span>
                                </div>
                                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <a
                                        href={`https://wa.me/917703000392?text=I'm interested in ${product.name}`}
                                        target="_blank"
                                        className="btn-primary !py-2 !px-4"
                                    >
                                        <MessageSquare className="w-4 h-4 mr-2" />
                                        Inquire Now
                                    </a>
                                </div>
                            </div>
                            <div className="p-6">
                                <span className="text-secondary text-sm font-bold uppercase tracking-wider">{product.category}</span>
                                <h4 className="text-xl font-bold text-primary mt-1 mb-2">{product.name}</h4>
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold text-primary">{product.price}</span>
                                    <span className="text-gray-400 line-through text-sm">₹{parseInt(product.price.replace(/[₹,]/g, '')) + 2000}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
