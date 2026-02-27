import React from 'react';
import Navbar from '../components/common/Navbar';
import WhatsAppButton from '../components/common/WhatsAppButton';
import Footer from '../components/common/Footer';
import Hero from '../components/home/Hero';
import AboutPreview from '../components/home/AboutPreview';
import FeaturedProducts from '../components/home/FeaturedProducts';
import Services from '../components/home/Services';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <main className="min-h-screen">
            <Navbar />
            <Hero />
            <AboutPreview />

            {/* Customer Social Proof Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="section-container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary font-bold text-sm mb-6 border border-secondary/20 uppercase tracking-widest">
                                Sultanpur's Trusted Choice
                            </span>
                            <h2 className="text-4xl md:text-5xl font-black text-primary mb-6 leading-tight">
                                Delivering Excellence to <span className="text-secondary">5000+</span> Happy Clients
                            </h2>
                            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                                Our commitment to quality and customer satisfaction has made us the leading IT hub in Sultanpur. See why thousands trust us with their tech needs.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/feedback" className="btn-primary">
                                    Read Customer Reviews
                                </Link>
                                <a href="tel:07703000392" className="btn-outline">
                                    Talk to Expert
                                </a>
                            </div>
                        </motion.div>

                        <div className="relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                                className="grid grid-cols-2 gap-4"
                            >
                                <img src="/src/assets/itworld1.jpeg" alt="Our Customer" className="w-full aspect-[4/5] object-cover rounded-3xl shadow-2xl mt-12 hover:scale-105 transition-transform duration-500" />
                                <img src="/src/assets/itworld3.jpeg" alt="Service Delivery" className="w-full aspect-[4/5] object-cover rounded-3xl shadow-2xl -mt-12 hover:scale-105 transition-transform duration-500" />
                            </motion.div>
                            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-secondary/5 blur-[100px] rounded-full"></div>
                        </div>
                    </div>
                </div>
            </section>

            <FeaturedProducts />
            <Services />

            {/* Contact & Map Section */}
            <section className="bg-white py-24">
                <div className="section-container">
                    <div className="text-center mb-16">
                        <h2 className="text-secondary font-bold mb-2">Find Us</h2>
                        <h3 className="text-4xl">Our <span className="text-primary">Location</span></h3>
                    </div>
                    <div className="glass-card overflow-hidden h-[450px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3581.442220464243!2d82.0735!3d26.2625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDE1JzQ1LjAiTiA4MsKwMDQnMjQuNiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="IT World Location"
                        ></iframe>
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppButton />
        </main>
    );
};

export default Home;
