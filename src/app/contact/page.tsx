'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, Check, MessageSquare } from 'lucide-react';

const SUBJECTS = ['Product Inquiry', 'Bespoke Commission', 'Servicing & Repairs', 'Press & Media', 'General Enquiry'];

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', subject: SUBJECTS[0], message: '' });
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((r) => setTimeout(r, 1400));
        setLoading(false);
        setSent(true);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="bg-gradient-to-br from-white via-luxury-rose/20 to-luxury-pink/10 pt-32 pb-20 px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="font-dm-sans text-xs tracking-[0.3em] uppercase text-luxury-gold mb-3"
                    >
                        We are here to help
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.8 }}
                        className="font-cormorant text-6xl text-luxury-dark font-light mb-5"
                    >
                        Get in Touch
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.55 }}
                        className="font-dm-sans text-gray-500 text-lg"
                    >
                        Our team of horological advisors is available Monday – Saturday, 9 AM – 7 PM CET.
                    </motion.p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-14">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    className="space-y-8"
                >
                    <div>
                        <h2 className="font-cormorant text-3xl text-luxury-dark mb-6">Our Maisons</h2>
                        {[
                            {
                                city: 'Geneva — Atelier',
                                address: '14 Rue de la Confédération, 1204 Genève, Switzerland',
                                phone: '+41 22 800 1200',
                                hours: 'Mon–Sat: 10:00 – 18:00 CET',
                                icon: MapPin,
                            },
                            {
                                city: 'Paris — Boutique',
                                address: '32 Rue de la Paix, 75002 Paris, France',
                                phone: '+33 1 42 65 0000',
                                hours: 'Mon–Sat: 10:00 – 19:00 CET',
                                icon: MapPin,
                            },
                            {
                                city: 'New York — Showroom',
                                address: '660 Madison Avenue, New York, NY 10022',
                                phone: '+1 212 000 9999',
                                hours: 'Mon–Fri: 10:00 – 18:00 EST',
                                icon: MapPin,
                            },
                        ].map(({ city, address, phone, hours, icon: Icon }) => (
                            <div key={city} className="mb-8 p-5 rounded-2xl bg-luxury-rose/10 border border-luxury-rose/20">
                                <h3 className="font-cormorant text-lg text-luxury-dark mb-3">{city}</h3>
                                <div className="space-y-2">
                                    <div className="flex gap-2.5">
                                        <Icon size={14} className="text-luxury-gold mt-0.5 flex-shrink-0" />
                                        <p className="font-dm-sans text-sm text-gray-600">{address}</p>
                                    </div>
                                    <div className="flex gap-2.5">
                                        <Phone size={14} className="text-luxury-gold mt-0.5 flex-shrink-0" />
                                        <p className="font-dm-sans text-sm text-gray-600">{phone}</p>
                                    </div>
                                    <div className="flex gap-2.5">
                                        <Clock size={14} className="text-luxury-gold mt-0.5 flex-shrink-0" />
                                        <p className="font-dm-sans text-sm text-gray-600">{hours}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-5 rounded-2xl bg-luxury-dark text-white">
                        <div className="flex items-center gap-2.5 mb-3">
                            <Mail size={15} className="text-luxury-pink" />
                            <span className="font-cormorant text-lg">Client Services</span>
                        </div>
                        <p className="font-dm-sans text-sm text-white/60 mb-2.5">For urgent enquiries:</p>
                        <a href="mailto:service@chronocart.com" className="font-dm-sans text-sm text-luxury-pink hover:text-white transition-colors">
                            service@chronocart.com
                        </a>
                        <p className="font-dm-sans text-sm text-white/60 mt-3">Media & press:</p>
                        <a href="mailto:press@chronocart.com" className="font-dm-sans text-sm text-luxury-pink hover:text-white transition-colors">
                            press@chronocart.com
                        </a>
                    </div>
                </motion.div>

                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="lg:col-span-2"
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-full bg-luxury-pink/20 flex items-center justify-center">
                            <MessageSquare size={18} className="text-luxury-gold" />
                        </div>
                        <h2 className="font-cormorant text-3xl text-luxury-dark">Send a Message</h2>
                    </div>

                    <AnimatePresence mode="wait">
                        {sent ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center py-20 text-center"
                            >
                                <div className="w-20 h-20 rounded-full bg-luxury-mint flex items-center justify-center mb-6">
                                    <Check size={32} className="text-green-600" />
                                </div>
                                <h3 className="font-cormorant text-3xl text-luxury-dark mb-3">Message Received</h3>
                                <p className="font-dm-sans text-gray-500 text-sm max-w-sm">
                                    Thank you for reaching out. A member of our team will respond within one business day.
                                </p>
                                <button
                                    onClick={() => { setSent(false); setForm({ name: '', email: '', subject: SUBJECTS[0], message: '' }); }}
                                    className="mt-8 font-dm-sans text-sm text-luxury-gold underline underline-offset-4 hover:text-luxury-dark transition-colors"
                                >
                                    Send another message
                                </button>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                onSubmit={handleSubmit}
                                initial={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="space-y-6"
                            >
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-2">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            placeholder="Jean Dupont"
                                            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-luxury-pink focus:ring-2 focus:ring-luxury-pink/20 outline-none font-dm-sans text-sm text-luxury-dark placeholder:text-gray-300 transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="jean@example.com"
                                            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-luxury-pink focus:ring-2 focus:ring-luxury-pink/20 outline-none font-dm-sans text-sm text-luxury-dark placeholder:text-gray-300 transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-2">
                                        Subject
                                    </label>
                                    <select
                                        value={form.subject}
                                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-luxury-pink focus:ring-2 focus:ring-luxury-pink/20 outline-none font-dm-sans text-sm text-luxury-dark bg-white transition-all"
                                    >
                                        {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        required
                                        rows={6}
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        placeholder="Please describe how we may assist you..."
                                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-luxury-pink focus:ring-2 focus:ring-luxury-pink/20 outline-none font-dm-sans text-sm text-luxury-dark placeholder:text-gray-300 transition-all resize-none"
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={loading}
                                    whileTap={{ scale: 0.97 }}
                                    className="flex items-center gap-2.5 bg-luxury-dark text-white px-10 py-4 rounded-full font-dm-sans text-sm tracking-widest uppercase hover:bg-luxury-charcoal transition-colors disabled:opacity-60"
                                >
                                    {loading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Sending…
                                        </>
                                    ) : (
                                        <>
                                            <Send size={15} />
                                            Send Message
                                        </>
                                    )}
                                </motion.button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
