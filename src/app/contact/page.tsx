'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, Check, MessageSquare } from 'lucide-react';

const SUBJECTS = ['Product Inquiry', 'Bespoke Commission', 'Servicing & Repairs', 'Press & Media', 'General Enquiry'];

const inputClass =
    'w-full px-4 py-3.5 rounded-xl border border-luxury-beige focus:border-luxury-gold-dark focus:ring-2 focus:ring-luxury-gold/20 outline-none font-sans text-sm text-luxury-navy placeholder:text-luxury-taupe/50 transition-all bg-white';

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', subject: SUBJECTS[0], message: '' });
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((r) => setTimeout(r, 700));
        setLoading(false);
        setSent(true);
    };

    return (
        <div className="min-h-screen bg-white">
            <div className="bg-luxury-cream border-b border-luxury-beige pt-32 pb-16 px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-luxury-gold-dark font-medium mb-3">
                        We are here to help
                    </p>
                    <h1 className="font-serif text-5xl sm:text-6xl text-luxury-navy font-light mb-4">
                        Get in Touch
                    </h1>
                    <p className="font-sans text-luxury-taupe text-base sm:text-lg">
                        Our horological advisors are available Monday – Saturday, 9 AM – 7 PM CET.
                    </p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-14">
                <div className="space-y-6">
                    <h2 className="font-serif text-3xl text-luxury-navy">Our Maisons</h2>
                    {[
                        {
                            city: 'Geneva — Atelier',
                            address: '14 Rue de la Confédération, 1204 Genève, Switzerland',
                            phone: '+41 22 800 1200',
                            hours: 'Mon–Sat: 10:00 – 18:00 CET',
                        },
                        {
                            city: 'Paris — Boutique',
                            address: '32 Rue de la Paix, 75002 Paris, France',
                            phone: '+33 1 42 65 0000',
                            hours: 'Mon–Sat: 10:00 – 19:00 CET',
                        },
                        {
                            city: 'New York — Showroom',
                            address: '660 Madison Avenue, New York, NY 10022',
                            phone: '+1 212 000 9999',
                            hours: 'Mon–Fri: 10:00 – 18:00 EST',
                        },
                    ].map(({ city, address, phone, hours }) => (
                        <div key={city} className="p-5 rounded-2xl bg-luxury-cream border border-luxury-beige">
                            <h3 className="font-serif text-lg text-luxury-navy mb-3">{city}</h3>
                            <div className="space-y-2">
                                <div className="flex gap-2.5">
                                    <MapPin size={14} className="text-luxury-gold-dark mt-0.5 flex-shrink-0" />
                                    <p className="font-sans text-sm text-luxury-taupe">{address}</p>
                                </div>
                                <div className="flex gap-2.5">
                                    <Phone size={14} className="text-luxury-gold-dark mt-0.5 flex-shrink-0" />
                                    <p className="font-sans text-sm text-luxury-taupe">{phone}</p>
                                </div>
                                <div className="flex gap-2.5">
                                    <Clock size={14} className="text-luxury-gold-dark mt-0.5 flex-shrink-0" />
                                    <p className="font-sans text-sm text-luxury-taupe">{hours}</p>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="p-6 rounded-2xl bg-luxury-navy text-luxury-cream">
                        <div className="flex items-center gap-2.5 mb-3">
                            <Mail size={15} className="text-luxury-gold" />
                            <span className="font-serif text-lg">Client Services</span>
                        </div>
                        <p className="font-sans text-xs text-luxury-cream/60 mb-1">For enquiries:</p>
                        <a href="mailto:service@chronocart.com" className="font-sans text-sm text-luxury-gold hover:text-luxury-cream transition-colors">
                            service@chronocart.com
                        </a>
                        <p className="font-sans text-xs text-luxury-cream/60 mt-4 mb-1">Media & press:</p>
                        <a href="mailto:press@chronocart.com" className="font-sans text-sm text-luxury-gold hover:text-luxury-cream transition-colors">
                            press@chronocart.com
                        </a>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-full bg-luxury-cream border border-luxury-beige flex items-center justify-center">
                            <MessageSquare size={17} className="text-luxury-gold-dark" />
                        </div>
                        <h2 className="font-serif text-3xl text-luxury-navy">Send a Message</h2>
                    </div>

                    <AnimatePresence mode="wait">
                        {sent ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex flex-col items-center justify-center py-20 text-center bg-luxury-cream border border-luxury-beige rounded-2xl px-6"
                            >
                                <div className="w-16 h-16 rounded-full bg-luxury-navy flex items-center justify-center mb-6">
                                    <Check size={28} className="text-luxury-gold" />
                                </div>
                                <h3 className="font-serif text-3xl text-luxury-navy mb-3">Message Received</h3>
                                <p className="font-sans text-luxury-taupe text-sm max-w-sm">
                                    Demo form submitted. In production this connects to your concierge email or CRM.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSent(false);
                                        setForm({ name: '', email: '', subject: SUBJECTS[0], message: '' });
                                    }}
                                    className="mt-8 font-sans text-xs tracking-[0.2em] uppercase text-luxury-gold-dark underline underline-offset-4 hover:text-luxury-navy transition-colors"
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
                                        <label htmlFor="contact-name" className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-2">
                                            Full Name
                                        </label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            required
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            placeholder="Jean Dupont"
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="contact-email" className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            required
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="jean@example.com"
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="contact-subject" className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-2">
                                        Subject
                                    </label>
                                    <select
                                        id="contact-subject"
                                        value={form.subject}
                                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                        className={inputClass}
                                    >
                                        {SUBJECTS.map((s) => (
                                            <option key={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="contact-message" className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        required
                                        rows={6}
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        placeholder="How can we help?"
                                        className={`${inputClass} resize-none`}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="inline-flex items-center gap-2.5 bg-luxury-navy text-luxury-cream px-10 py-4 rounded-full font-sans text-xs tracking-[0.22em] uppercase hover:bg-luxury-charcoal transition-colors disabled:opacity-60"
                                >
                                    {loading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-luxury-cream/30 border-t-luxury-cream rounded-full animate-spin" />
                                            Sending…
                                        </>
                                    ) : (
                                        <>
                                            <Send size={15} />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
