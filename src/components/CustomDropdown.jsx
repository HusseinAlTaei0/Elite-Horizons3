import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

export default function CustomDropdown({ options, value, onChange, placeholder, className = "" }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Click Outside to Close
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (option) => {
        onChange(option);
        setIsOpen(false);
    };

    const selectedOption = options.find(opt => opt.value === value);

    return (
        <div className={`relative w-full ${className}`} ref={dropdownRef}>
            {/* Trigger Button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between gap-4 bg-white/50 border border-slate-200 rounded-xl px-4 py-3.5 text-right transition-all focus:border-accent-gold/50 hover:bg-white group shadow-sm"
            >
                {/* Chevron Icon - RTL friendly on the left */}
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="text-accent-gold"
                >
                    <ChevronDown size={18} />
                </motion.div>

                <div className="flex flex-col items-start leading-none flex-1 overflow-hidden">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                        {placeholder}
                    </span>
                    <span className={`text-sm font-bold truncate ${selectedOption ? 'text-[#0f172a]' : 'text-slate-300'}`}>
                        {selectedOption ? selectedOption.label : 'يرجى الاختيار'}
                    </span>
                </div>
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                        className="absolute top-full left-0 right-0 mt-2 z-[100] backdrop-blur-3xl bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden p-2"
                    >
                        <div className="flex flex-col gap-1 max-h-64 overflow-y-auto custom-scrollbar">
                            {options.map((option) => {
                                const isActive = value === option.value;
                                return (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => handleSelect(option)}
                                        className={`flex items-center justify-between px-4 py-3 text-right text-sm transition-all rounded-xl ${isActive
                                            ? 'bg-accent-gold/10 text-[#0f172a]'
                                            : 'text-slate-500 hover:bg-slate-50 hover:text-[#0f172a]'
                                            }`}
                                    >
                                        <div className="w-5 flex items-center justify-center">
                                            {isActive && <Check size={16} className="text-accent-gold" />}
                                        </div>
                                        <span className="font-bold tracking-tight">{option.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
