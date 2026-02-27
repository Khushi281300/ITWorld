import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary pt-20 pb-10 text-white overflow-hidden relative">
            <div className="section-container">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-bold mb-6 flex items-center">
                            IT <span className="text-secondary ml-1">World</span>
                        </h3>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Your one-stop destination for high-quality IT products and expert electronics repair services in Sultanpur since 2014.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-secondary-light">Quick Links</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/products" className="hover:text-white transition-colors">Products</Link></li>
                            <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                            <li><Link to="/feedback" className="hover:text-white transition-colors">Give Feedback</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-secondary-light">Products</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li>Laptops & PCs</li>
                            <li>Printers & Scanners</li>
                            <li>CCTV & Security</li>
                            <li>Computer Accessories</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-secondary-light">Contact Us</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 mr-3 text-secondary shrink-0" />
                                <span>B-8 Sundar Lal Super Market, Sultanpur, UP 228001</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 mr-3 text-secondary shrink-0" />
                                <span>07703000392</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 mr-3 text-secondary shrink-0" />
                                <span>support@itworld.com</span>
                            </li>
                            <li className="flex items-center">
                                <Clock className="w-5 h-5 mr-3 text-secondary shrink-0" />
                                <span>Mon-Sat: 10AM - 8PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/10 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} IT World Sultanpur. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
