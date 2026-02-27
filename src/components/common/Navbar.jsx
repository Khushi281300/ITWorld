import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Laptop, Phone, MessageSquare, ShoppingBag } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/products' },
        { name: 'Services', href: '/services' },
        { name: 'Feedback', href: '/feedback' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0 flex items-center cursor-pointer">
                        <Laptop className={`h-8 w-8 ${scrolled ? 'text-secondary' : 'text-white'}`} />
                        <span className={`ml-2 text-2xl font-bold tracking-tight ${scrolled ? 'text-primary' : 'text-white'}`}>
                            IT <span className={`${scrolled ? 'text-secondary' : 'text-secondary-light'}`}>World</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={`font-medium transition-colors ${scrolled ? 'text-primary hover:text-secondary' : 'text-white/80 hover:text-white'}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <a href="tel:07703000392" className="btn-primary py-2 px-4 text-sm">
                                <Phone className="w-4 h-4 mr-2" />
                                Call Now
                            </a>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-primary hover:text-secondary focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-lg absolute w-full shadow-xl">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className="block px-3 py-2 rounded-md text-base font-medium text-primary hover:text-secondary"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 pb-2 border-t border-gray-100 px-3 flex flex-col space-y-3">
                            <a href="tel:07703000392" className="btn-primary w-full text-center">
                                <Phone className="w-4 h-4 mr-2 inline" />
                                Call Now
                            </a>
                            <a href="https://wa.me/917703000392" className="btn-outline w-full text-center">
                                <MessageSquare className="w-4 h-4 mr-2 inline" />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
