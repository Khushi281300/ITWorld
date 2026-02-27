import React from 'react';
import { MessageSquare } from 'lucide-react';

const WhatsAppButton = () => {
    return (
        <a
            href="https://wa.me/917703000392"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group flex items-center"
            aria-label="Chat on WhatsApp"
        >
            <MessageSquare className="w-6 h-6" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-semibold ml-0 group-hover:ml-2">
                Chat with us
            </span>
        </a>
    );
};

export default WhatsAppButton;
