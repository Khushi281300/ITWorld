import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import WhatsAppButton from '../components/common/WhatsAppButton';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Send, CheckCircle, Image as ImageIcon, X } from 'lucide-react';

// Import local assets
import itworld1 from '../assets/itworld1.jpeg';
import itworld2 from '../assets/itworld2.jpeg';
import itworld3 from '../assets/itworld3.jpeg';
import itworld4 from '../assets/itworld4.jpeg';
import itworld5 from '../assets/itworld5.jpeg';
import itworld6 from '../assets/itworld6.jpeg';
import itworld7 from '../assets/itworld7.jpeg';
import itworld8 from '../assets/itworld8.jpeg';
import itworld9 from '../assets/itworld9.jpeg';
import itworld10 from '../assets/itworld10.jpeg';
import itworld11 from '../assets/itworld11.jpeg';
import itworld12 from '../assets/itworld12.jpeg';
import itworld13 from '../assets/itworld13.jpeg';
import itworld14 from '../assets/itworld14.jpeg';

const customerPhotos = [
    itworld1, itworld2, itworld3, itworld4, itworld5, itworld6, itworld7,
    itworld8, itworld9, itworld10, itworld11, itworld12, itworld13, itworld14
];

const Feedback = () => {
    const [rating, setRating] = useState(5);
    const [submitted, setSubmitted] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    const reviews = [
        { name: 'Amit Kumar', rating: 5, comment: 'Best laptop repair shop in Sultanpur. Fixed my Dell laptop in 2 hours!', date: '2 days ago' },
        { name: 'Suresh Yadav', rating: 5, comment: 'Prompt CCTV installation at our office. Very professional team.', date: '1 week ago' },
        { name: 'Priya Singh', rating: 4, comment: 'Good collection of accessories and genuine products.', date: '2 weeks ago' }
    ];

    return (
        <div className="min-h-screen bg-accent-muted">
            <Navbar />

            <div className="bg-primary pt-32 pb-20 px-4 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-secondary rounded-full blur-3xl"></div>
                    <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary rounded-full blur-3xl"></div>
                </div>
                <h1 className="text-4xl text-white font-bold mb-4 relative z-10">Customer Feedback</h1>
                <p className="text-gray-400 relative z-10">We value your opinion and strive to improve our services.</p>
            </div>

            <div className="section-container">
                {/* Gallery Section */}
                <section className="mb-24">
                    <div className="text-center mb-12">
                        <h2 className="text-secondary font-bold mb-2 uppercase tracking-widest">Our Happy Customers</h2>
                        <h3 className="text-3xl font-bold text-primary">Moments from <span className="text-secondary">IT World</span></h3>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                        {customerPhotos.map((img, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                                onClick={() => setSelectedImage(img)}
                            >
                                <img
                                    src={img}
                                    alt={`Happy Customer ${i + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <ImageIcon className="text-white w-6 h-6" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <div className="grid md:grid-cols-2 gap-16 items-start pb-20">
                    {/* Review Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16"></div>

                        {submitted ? (
                            <div className="text-center py-12">
                                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle className="w-10 h-10 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-primary mb-2">Thank You!</h3>
                                <p className="text-gray-500 mb-8">Your feedback has been submitted successfully.</p>
                                <button onClick={() => setSubmitted(false)} className="btn-outline">Give Another Review</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                <h3 className="text-2xl font-bold text-primary mb-6">Write a Review</h3>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">How was your experience?</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((s) => (
                                            <button
                                                key={s}
                                                type="button"
                                                onClick={() => setRating(s)}
                                                className={`p-2 transition-colors ${rating >= s ? 'text-yellow-500' : 'text-gray-200'}`}
                                            >
                                                <Star className={`w-8 h-8 ${rating >= s ? 'fill-current' : ''}`} />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Full Name</label>
                                        <input required className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Phone (Optional)</label>
                                        <input className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all" placeholder="07703000392" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Your Feedback</label>
                                    <textarea required rows="4" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all" placeholder="Write about your experience..." />
                                </div>

                                <button type="submit" className="btn-primary w-full py-4 shadow-xl hover:shadow-secondary/20">
                                    <Send className="w-4 h-4 mr-2" />
                                    Submit Feedback
                                </button>
                            </form>
                        )}
                    </motion.div>

                    {/* Recent Reviews */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold text-primary flex items-center">
                            Recent Reviews
                            <span className="ml-3 px-3 py-1 bg-secondary/10 text-secondary text-xs rounded-full">3 Reviews</span>
                        </h3>
                        {reviews.map((r, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-lg hover:shadow-xl transition-all"
                            >
                                <div className="flex justify-between items-center mb-4">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center text-primary font-bold mr-3 border border-primary/10">
                                            {r.name[0]}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-primary">{r.name}</h4>
                                            <span className="text-xs text-gray-400">{r.date}</span>
                                        </div>
                                    </div>
                                    <div className="flex text-yellow-500">
                                        {[1, 2, 3, 4, 5].map((s) => (
                                            <Star key={s} className={`w-4 h-4 ${r.rating >= s ? 'fill-current' : 'text-gray-200'}`} />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-gray-600 leading-relaxed italic border-l-4 border-secondary/20 pl-4 ml-2">"{r.comment}"</p>
                            </motion.div>
                        ))}

                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="p-8 rounded-[2.5rem] bg-gradient-to-br from-secondary to-secondary-dark text-white text-center shadow-2xl relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                            <Star className="absolute -top-4 -left-4 w-16 h-16 text-white/10 rotate-12" />
                            <h4 className="text-xl font-bold mb-2 relative z-10">Review us on Google</h4>
                            <p className="text-sm text-white/80 mb-6 relative z-10">Your feedback helps the Sultanpur community find the best IT shop.</p>
                            <a href="https://g.page/itworld-sultanpur/review" target="_blank" className="inline-block px-6 py-2 bg-white text-secondary font-bold rounded-full hover:bg-accent hover:text-secondary-dark transition-all relative z-10">
                                Click here to review &rarr;
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-primary/95 flex items-center justify-center p-4 md:p-10"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button className="absolute top-10 right-10 text-white hover:text-secondary transition-colors">
                            <X className="w-8 h-8" />
                        </button>
                        <motion.img
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            src={selectedImage}
                            className="max-w-full max-h-full rounded-2xl shadow-2xl border-4 border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default Feedback;
