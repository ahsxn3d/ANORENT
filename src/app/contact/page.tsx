"use client";

import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { GYM_INFO, WHATSAPP_LINK } from '@/data/gymData';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { ButterButton } from '@/components/ButterButton';

export default function ContactPage() {
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    goal: 'Trial Class Booking',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pt-12 pb-20 space-y-16">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-2">
          <MapPin className="w-3.5 h-3.5 text-amber-500" />
          <span className="font-sans uppercase text-xs md:text-sm tracking-[0.3em] font-bold text-amber-500">Packages Mall, Lahore Hub</span>
        </div>

        <h1 className="font-display font-black uppercase text-6xl sm:text-7xl md:text-8xl tracking-tighter leading-[0.85] text-white">
          GET IN TOUCH WITH{' '}
          <span className="text-amber-500 drop-shadow-[0_0_30px_rgba(245,158,11,0.5)]">
            BRAVE GYM
          </span>
        </h1>

        <p className="font-sans text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
          Visit our facility next to Packages Mall, Walton Road, Lahore, or drop us a direct message for inquiries and trial passes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <h3 className="font-display font-black text-xl uppercase text-white tracking-tight border-b border-white/10 pb-4">
              Facility Information
            </h3>

            <div className="space-y-5 text-xs text-zinc-300">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-sans font-bold text-white uppercase tracking-wider mb-0.5">Location Address</div>
                  <div className="font-sans text-zinc-400 leading-relaxed font-normal">{GYM_INFO.fullAddress}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-sans font-bold text-white uppercase tracking-wider mb-0.5">Direct Phone / WhatsApp</div>
                  <a href={`tel:${GYM_INFO.phone}`} className="font-sans text-amber-500 font-black hover:underline text-sm">
                    {GYM_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-sans font-bold text-white uppercase tracking-wider mb-0.5">Operational Hours</div>
                  <div className="font-sans text-zinc-400">Mon - Sat: <span className="text-white font-bold">{GYM_INFO.timings.weekdays}</span></div>
                  <div className="font-sans text-zinc-400 mt-1">Sunday: <span className="text-white font-bold">{GYM_INFO.timings.sunday}</span></div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-sans font-bold py-4 rounded-full text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all hover:scale-105 cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Instant WhatsApp Concierge</span>
              </a>
            </div>
          </div>

          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-2 shadow-2xl overflow-hidden h-64 relative">
            <iframe
              title="Brave Gym Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.488351543187!2d74.3486111!3d31.4552778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391906a5e1e1e1e1%3A0x1e1e1e1e1e1e1e1e!2sPackages%20Mall!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
              className="w-full h-full rounded-2xl filter brightness-90 contrast-125 grayscale-[0.2]"
              loading="lazy"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
            <h3 className="font-display font-black text-2xl uppercase text-white tracking-tight mb-2">
              SEND US A MESSAGE
            </h3>
            <p className="font-sans text-xs text-zinc-400 mb-8">
              Fill out the form below to inquire about memberships, private sessions, or trial passes.
            </p>

            {submitted ? (
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-3xl p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-6 h-6 stroke-[3]" />
                </div>
                <h4 className="font-display font-black text-2xl text-white uppercase">MESSAGE SENT!</h4>
                <p className="font-sans text-xs text-zinc-300">
                  Thank you, <span className="text-amber-500 font-bold">{contactForm.name}</span>. Our team at Brave Gym Packages Mall will reach back out to you shortly.
                </p>
                <ButterButton
                  variant="dark"
                  size="sm"
                  onClick={() => setSubmitted(false)}
                  className="mt-2"
                >
                  Send Another Message
                </ButterButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bilal Ahmed"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full bg-zinc-950/80 border border-white/10 focus:border-amber-500 rounded-full px-5 py-3.5 font-sans text-sm text-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 mb-2">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0322 5133336"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="w-full bg-zinc-950/80 border border-white/10 focus:border-amber-500 rounded-full px-5 py-3.5 font-sans text-sm text-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 mb-2">
                    Inquiry Topic / Goal
                  </label>
                  <select
                    value={contactForm.goal}
                    onChange={(e) => setContactForm({ ...contactForm, goal: e.target.value })}
                    className="w-full bg-zinc-950 border border-white/10 focus:border-amber-500 rounded-full px-5 py-3.5 font-sans text-sm text-white outline-none transition-colors"
                  >
                    <option value="Trial Class Booking">Free Trial Class Pass</option>
                    <option value="Combat Sports (Muay Thai / MMA / Boxing)">Combat Sports (Muay Thai / MMA / Boxing)</option>
                    <option value="Personal Training Inquiry">1-on-1 Personal Training</option>
                    <option value="Open Gym & Facilities">Open Gym Facility Access</option>
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your message or question here..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full bg-zinc-950/80 border border-white/10 focus:border-amber-500 rounded-3xl p-4 font-sans text-sm text-white outline-none transition-colors resize-none"
                  />
                </div>

                <ButterButton
                  variant="amber"
                  size="lg"
                  icon={<Send className="w-5 h-5" />}
                  type="submit"
                  className="w-full mt-2"
                >
                  Send Message To Brave Gym
                </ButterButton>
              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
