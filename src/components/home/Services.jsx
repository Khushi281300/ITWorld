import React from 'react';
import { Settings, ShieldCheck, Cpu, Wifi, Printer, Monitor, HardDrive } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
    const services = [
        {
            title: 'Laptop Repair',
            desc: 'Expert hardware & software troubleshooting for all brands.',
            icon: <Monitor className="w-8 h-8" />
        },
        {
            title: 'CCTV Installation',
            desc: 'Complete security setup with remote monitoring.',
            icon: <ShieldCheck className="w-8 h-8" />
        },
        {
            title: 'Printer Service',
            desc: 'Ink-tank and laser printer repair and maintenance.',
            icon: <Printer className="w-8 h-8" />
        },
        {
            title: 'Networking',
            desc: 'Office and home Wi-Fi setup and configuration.',
            icon: <Wifi className="w-8 h-8" />
        },
        {
            title: 'PC Assembly',
            desc: 'Custom gaming and workstations built to your specs.',
            icon: <Cpu className="w-8 h-8" />
        },
        {
            title: 'Data Recovery',
            desc: 'Retrieve lost data from hard drives and SSDs.',
            icon: <HardDrive className="w-8 h-8" />
        }
    ];

    return (
        <section className="bg-primary py-24 relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[120px]"></div>

            <div className="section-container relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-secondary-light font-bold mb-2 uppercase tracking-widest">Our Expertise</h2>
                    <h3 className="text-4xl text-white">IT Services <span className="text-secondary-light">We Provide</span></h3>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-secondary/50 transition-all duration-300 group hover:bg-white/10"
                        >
                            <div className="bg-secondary/20 p-4 rounded-xl w-fit mb-6 text-secondary-light group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                                {service.icon}
                            </div>
                            <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                            <p className="text-gray-300 leading-relaxed font-medium">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
