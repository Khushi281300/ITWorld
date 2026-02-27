import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import WhatsAppButton from '../components/common/WhatsAppButton';
import Services from '../components/home/Services';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const ServicesPage = () => {
    const detailedServices = [
        { title: 'Laptop & Desktop Repair', items: ['Motherboard Repair', 'Screen Replacement', 'OS Installation', 'Keyboard Fix', 'Hinge Repair'] },
        { title: 'Printer & Scanner', items: ['Toner Refilling', 'Head Cleaning', 'Paper Jam Fix', 'Network Printer Setup', 'Scanner Repair'] },
        { title: 'Security Systems', items: ['IP Camera Setup', 'NVR/DVR Config', 'Mobile View Setup', 'Night Vision Cameras', 'Maintenance AMC'] },
        { title: 'Software & Data', items: ['Data Recovery', 'Virus Removal', 'Tally Setup', 'Office Activation', 'Backup Solutions'] }
    ];

    return (
        <div className="min-h-screen bg-accent-muted">
            <Navbar />

            <div className="bg-primary pt-32 pb-20 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl text-white font-bold mb-4">Our Services</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Professional IT solutions tailored to your needs. We provide expert repair and installation services in Sultanpur.
                    </p>
                </div>
            </div>

            <Services />

            <section className="py-20 bg-white">
                <div className="section-container">
                    <div className="text-center mb-16">
                        <h2 className="text-secondary font-bold mb-2 uppercase">Core Specialization</h2>
                        <h3 className="text-3xl font-bold">Comprehensive <span className="text-primary">IT Support</span></h3>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {detailedServices.map((service, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-card p-6"
                            >
                                <h4 className="text-lg font-bold text-primary mb-6 border-b pb-4">{service.title}</h4>
                                <ul className="space-y-3">
                                    {service.items.map((item, idx) => (
                                        <li key={idx} className="flex items-center text-gray-600 text-sm">
                                            <CheckCircle2 className="w-4 h-4 text-secondary mr-2 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-20 bg-primary/5 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between border border-secondary/10">
                        <div className="mb-8 md:mb-0">
                            <h4 className="text-2xl font-bold text-primary mb-2">Need a Custom Quote?</h4>
                            <p className="text-gray-600">Contact us for bulk orders or complex enterprise installations.</p>
                        </div>
                        <a href="tel:07703000392" className="btn-primary px-8">
                            Call For Inquiry
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default ServicesPage;
