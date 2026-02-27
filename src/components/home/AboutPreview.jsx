import React from 'react';
import { CheckCircle2, Award, Clock, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutPreview = () => {
    const features = [
        { icon: <Award className="w-10 h-10 text-secondary" />, title: 'Premium Products', desc: 'Authorized partner for leading brands like HP, Dell, and Canon.' },
        { icon: <Clock className="w-10 h-10 text-secondary" />, title: 'Fast Service', desc: 'Expert laptop and printer repairs with quick turnaround time.' },
        { icon: <CheckCircle2 className="w-10 h-10 text-secondary" />, title: 'Genuine Parts', desc: 'We only use original spare parts for your valuable electronics.' },
        { icon: <Headphones className="w-10 h-10 text-secondary" />, title: 'Expert Support', desc: 'Professional advice and lifelong assistance for all your IT needs.' },
    ];

    return (
        <section className="bg-white py-20 overflow-hidden">
            <div className="section-container">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-primary mb-2">Why Sultanpur Chooses</h2>
                        <h3 className="section-heading text-4xl mb-6">IT World</h3>
                        <p className="text-gray-600 mb-8 text-lg">
                            Located in the heart of Sultanpur at Sundar Lal Super Market, IT World has been a pioneer in delivering top-notch IT solutions. From helping you choose your first laptop to securing your premises with advanced CCTV, we are here for you.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <CheckCircle2 className="text-secondary w-6 h-6 shrink-0" />
                                <p className="font-medium text-primary">Over 10 years of market presence in Sultanpur</p>
                            </div>
                            <div className="flex items-start space-x-3">
                                <CheckCircle2 className="text-secondary w-6 h-6 shrink-0" />
                                <p className="font-medium text-primary">Reliable after-sales service and support</p>
                            </div>
                            <div className="flex items-start space-x-3">
                                <CheckCircle2 className="text-secondary w-6 h-6 shrink-0" />
                                <p className="font-medium text-primary">Custom PC builds for gaming and professional use</p>
                            </div>
                        </div>

                        <button className="mt-10 btn-outline">
                            Learn More About Us
                        </button>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-6">
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="p-6 rounded-2xl bg-accent-muted border border-gray-100 hover:border-secondary/30 transition-colors group"
                            >
                                <div className="mb-4 transform transition-transform group-hover:scale-110 duration-300">
                                    {f.icon}
                                </div>
                                <h4 className="text-primary font-bold mb-2">{f.title}</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutPreview;
