import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import WhatsAppButton from '../components/common/WhatsAppButton';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
    return (
        <div className="min-h-screen bg-accent-muted">
            <Navbar />

            <div className="bg-primary pt-32 pb-40 px-4 text-center">
                <h1 className="text-4xl text-white font-bold mb-4">Get In Touch</h1>
                <p className="text-gray-400">Need support or have a question? We're here to help.</p>
            </div>

            <div className="section-container -mt-32">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Contact Cards */}
                    <div className="lg:col-span-1 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
                        >
                            <div className="flex items-start">
                                <div className="bg-secondary/10 p-3 rounded-xl text-secondary mr-4">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-primary mb-1">Our Location</h4>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        B-8 Sundar Lal Super Market, Sultanpur, UP 228001
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
                        >
                            <div className="flex items-start">
                                <div className="bg-secondary/10 p-3 rounded-xl text-secondary mr-4">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-primary mb-1">Call Us</h4>
                                    <p className="text-gray-500 text-sm">07703000392</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
                        >
                            <div className="flex items-start">
                                <div className="bg-secondary/10 p-3 rounded-xl text-secondary mr-4">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-primary mb-1">Working Hours</h4>
                                    <p className="text-gray-500 text-sm">Mon - Sat: 10:00 AM - 08:00 PM</p>
                                    <p className="text-gray-500 text-sm">Sunday: Closed</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100"
                    >
                        <form className="space-y-6">
                            <h3 className="text-2xl font-bold text-primary mb-6">Send Message</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <input required className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 outline-none focus:ring-2 focus:ring-secondary" placeholder="Your Name" />
                                <input required type="email" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 outline-none focus:ring-2 focus:ring-secondary" placeholder="Email Address" />
                            </div>
                            <input required className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 outline-none focus:ring-2 focus:ring-secondary" placeholder="Subject / Product Interest" />
                            <textarea required rows="5" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 outline-none focus:ring-2 focus:ring-secondary" placeholder="Your Message"></textarea>

                            <div className="flex flex-col md:flex-row gap-4 pt-4">
                                <button type="submit" className="btn-primary flex-1 py-4 justify-center">
                                    <Send className="w-4 h-4 mr-2" />
                                    Send via Email
                                </button>
                                <a href="https://wa.me/917703000392" className="btn-outline flex-1 py-4 justify-center !border-[#25D366] !text-[#25D366] hover:!bg-[#25D366] hover:!text-white">
                                    <MessageSquare className="w-4 h-4 mr-2" />
                                    Direct WhatsApp
                                </a>
                            </div>
                        </form>
                    </motion.div>
                </div>

                {/* Full Width Map */}
                <div className="mt-20 rounded-3xl overflow-hidden shadow-2xl h-[500px] border border-gray-100">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3581.442220464243!2d82.0735!3d26.2625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDE1JzQ1LjAiTiA4MsKwMDQnMjQuNiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        title="IT World Store Map"
                    ></iframe>
                </div>
            </div>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default Contact;
