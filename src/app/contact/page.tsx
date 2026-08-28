"use client";

import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle2, ExternalLink } from 'lucide-react';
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

  const googleMapsUrl = "https://maps.google.com/?q=Packages+Mall+Lahore+Walton+Road";

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16 space-y-12">
      {/* Page Header */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-1">
          <MapPin className="w-3.5 h-3.5 text-amber-500" />
          <span className="font-sans uppercase text-xs md:text-sm tracking-[0.3em] font-bold text-amber-500">
            Packages Mall, Lahore Hub
          </span>
        </div>

        <h1 className="font-display font-black uppercase text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-white">
          GET IN TOUCH WITH{' '}
          <span className="text-amber-500 drop-shadow-[0_0_30px_rgba(245,158,11,0.5)]">
            BRAVE GYM
          </span>
        </h1>

        <p className="font-sans text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
          Visit our facility at Packages Mall, Walton Road, Lahore, or drop us a direct message for inquiries and trial passes.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN: Seamless High-Density Dark-Mode Glass Card */}
        <div className="lg:col-span-5 bg-zinc-900 border border-white/5 md:bg-zinc-900/40 md:backdrop-blur-xl rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative shadow-md md:shadow-2xl space-y-6">
          
          {/* 1. Header & Info */}
          <div>
            <h3 className="text-amber-500 text-xs font-black tracking-widest uppercase mb-5">
              FACILITY INFORMATION
            </h3>

            <div className="space-y-4 text-xs text-zinc-300">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-white uppercase tracking-wider text-[11px] mb-0.5">Location</div>
                  <div className="text-zinc-400 leading-relaxed font-normal">
                    {GYM_INFO.fullAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-white uppercase tracking-wider text-[11px] mb-0.5">Phone / WhatsApp</div>
                  <a
                    href={`tel:${GYM_INFO.phone}`}
                    className="font-bold text-amber-400 hover:text-amber-300 transition-colors text-sm"
                  >
                    {GYM_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-white uppercase tracking-wider text-[11px] mb-0.5">Hours</div>
                  <div className="text-zinc-400 leading-relaxed font-normal">
                    Mon - Sat: <span className="text-white font-medium">06:00 AM - 11:00 PM</span>
                  </div>
                  <div className="text-zinc-400 leading-relaxed font-normal">
                    Sun: <span className="text-white font-medium">10:00 AM - 06:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. WhatsApp Quick CTA */}
          <div>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold rounded-2xl flex items-center justify-center gap-2 mb-6 transition-all duration-300 shadow-[0_0_20px_rgba(37,211,102,0.3)] text-xs uppercase tracking-wider hover:scale-[1.02] active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4 text-black shrink-0" />
              <span>Instant WhatsApp Concierge</span>
            </a>

            {/* 3. Custom Obsidian Dark-Mode Map Frame */}
            <div className="relative w-full h-56 rounded-2xl overflow-hidden border border-white/10 group bg-zinc-950">
              <iframe
                title="Brave Gym Packages Mall Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.488351543187!2d74.3486111!3d31.4552778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391906a5e1e1e1e1%3A0x1e1e1e1e1e1e1e1e!2sPackages%20Mall!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
                className="w-full h-full border-0 filter invert-[92%] hue-rotate-180 contrast-[120%] brightness-[85%] grayscale-[30%] group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Map Overlay Badge */}
              <div className="absolute bottom-3 left-3 bg-zinc-950/85 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs text-zinc-300 pointer-events-none shadow-lg">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
                <span className="font-medium text-[11px]">Packages Mall, Lahore</span>
              </div>

              {/* Open in Maps Link */}
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 right-3 bg-zinc-900/90 hover:bg-amber-500 hover:text-black text-white text-xs font-bold px-3 py-1.5 rounded-full transition-all duration-200 flex items-center gap-1.5 shadow-md border border-white/10"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Sleek Glass Contact Form */}
        <div className="lg:col-span-7 bg-zinc-900 border border-white/10 md:bg-zinc-900/40 md:backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-md md:shadow-2xl flex flex-col justify-between">
          <div>
            <h3 className="font-display font-black text-2xl sm:text-3xl uppercase text-white tracking-tight mb-2">
              SEND US A MESSAGE
            </h3>
            <p className="font-sans text-xs text-zinc-400 mb-8 leading-relaxed">
              Fill out the form below to inquire about memberships, private fight coaching, or trial passes.
            </p>

            {submitted ? (
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-3xl p-8 sm:p-12 text-center space-y-4 my-8">
                <div className="w-14 h-14 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(245,158,11,0.4)]">
                  <CheckCircle2 className="w-7 h-7 stroke-[3]" />
                </div>
                <h4 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
                  MESSAGE SENT!
                </h4>
                <p className="font-sans text-xs sm:text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-amber-500 font-bold">{contactForm.name}</span>. Our athletic concierge team at Brave Gym Packages Mall will get back to you shortly.
                </p>
                <div className="pt-2">
                  <ButterButton
                    variant="dark"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </ButterButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                      className="w-full bg-zinc-950/80 border border-white/10 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 rounded-2xl px-5 py-3.5 font-sans text-sm text-white outline-none transition-all placeholder:text-zinc-600"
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
                      className="w-full bg-zinc-950/80 border border-white/10 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 rounded-2xl px-5 py-3.5 font-sans text-sm text-white outline-none transition-all placeholder:text-zinc-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 mb-2">
                    Inquiry Topic / Goal
                  </label>
                  <select
                    value={contactForm.goal}
                    onChange={(e) => setContactForm({ ...contactForm, goal: e.target.value })}
                    className="w-full bg-zinc-950 border border-white/10 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 rounded-2xl px-5 py-3.5 font-sans text-sm text-white outline-none transition-all cursor-pointer"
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
                    placeholder="Write your message or training goals here..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full bg-zinc-950/80 border border-white/10 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 rounded-3xl p-4 font-sans text-sm text-white outline-none transition-all resize-none placeholder:text-zinc-600"
                  />
                </div>

                <div className="pt-2">
                  <ButterButton
                    variant="amber"
                    size="lg"
                    icon={<Send className="w-5 h-5" />}
                    type="submit"
                    className="w-full"
                  >
                    Send Message To Brave Gym
                  </ButterButton>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
