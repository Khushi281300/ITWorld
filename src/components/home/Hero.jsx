import { Link } from 'react-router-dom';
import { Phone, MessageSquare, ShoppingBag, ArrowRight, Laptop } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-primary overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>

            <div className="section-container relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-2 px-4 rounded-full bg-secondary/10 text-secondary-light font-bold text-sm mb-6 border border-secondary/20 uppercase tracking-widest">
                        Premium IT Solutions Sultanpur
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
                        Powering Your <span className="text-secondary-light">Tech Lifestyle</span>
                    </h1>
                    <p className="text-gray-300 text-xl mb-10 max-w-xl leading-relaxed">
                        Sultanpur's premier destination for high-end laptops, genuine components, and industry-leading CCTV security systems.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/products" className="btn-primary group">
                            View Products
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <a href="https://wa.me/917703000392" className="btn-outline !border-secondary !text-secondary hover:!bg-secondary hover:!text-white">
                            <MessageSquare className="mr-2 w-5 h-5" />
                            WhatsApp Inquiry
                        </a>
                    </div>

                    <div className="mt-12 flex items-center space-x-8">
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-white">10+</span>
                            <span className="text-sm text-gray-500">Years Exp</span>
                        </div>
                        <div className="w-px h-10 bg-gray-800"></div>
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-white">5K+</span>
                            <span className="text-sm text-gray-500">Fixed Devices</span>
                        </div>
                        <div className="w-px h-10 bg-gray-800"></div>
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-white">4.8</span>
                            <span className="text-sm text-gray-500">Rating</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden md:block"
                >
                    <div className="relative z-10 glass-card p-4 overflow-hidden group">
                        <img
                            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800"
                            alt="Premium Laptops"
                            className="rounded-xl object-cover w-full h-[400px] transition-transform duration-700 group-hover:scale-105"
                        />
                        {/* Overlay badge */}
                        <div className="absolute bottom-10 left-10 glass-card p-4 flex items-center space-x-3 max-w-[200px]">
                            <div className="bg-secondary p-2 rounded-lg">
                                <Laptop className="text-white w-6 h-6" />
                            </div>
                            <p className="text-sm font-bold text-primary">New Laptop Arrivals</p>
                        </div>
                    </div>

                    {/* Floating elements */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary rounded-2xl -z-0 rotate-12"></div>
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-secondary/30 rounded-full -z-0"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
