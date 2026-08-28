import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, ExternalLink, CheckCircle2 } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface ContactAndLocationProps {
  onOpenWhatsApp: () => void;
}

export const ContactAndLocation: React.FC<ContactAndLocationProps> = ({ onOpenWhatsApp }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>Facility Location & Support</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            FIND US AT PACKAGES MALL
          </h2>
          <p className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">
            Ready to train? Visit our reception or get in touch directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Contact Details & Directions */}
          <div className="space-y-6">
            
            {/* Location Card */}
            <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 hover:border-amber-400/40 rounded-3xl p-8 transition-all shadow-xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                  <MapPin className="w-6 h-6 stroke-[2]" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white uppercase tracking-wide mb-1">
                    Facility Address
                  </h3>
                  <p className="text-sm text-zinc-300 font-medium leading-relaxed">
                    {GYM_INFO.location}
                  </p>
                  <a
                    href="https://maps.google.com/?q=Packages+Mall+Walton+Road+Lahore"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider mt-3 transition-colors"
                  >
                    <span>Open In Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/5">
                
                {/* Phone */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-zinc-950/60 border border-white/5">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <div>
                    <div className="text-[10px] uppercase font-bold text-zinc-400">Call Front Desk</div>
                    <a href={`tel:${GYM_INFO.phone}`} className="text-xs font-bold text-white hover:text-amber-400">
                      {GYM_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-zinc-950/60 border border-white/5">
                  <Mail className="w-4 h-4 text-amber-400" />
                  <div>
                    <div className="text-[10px] uppercase font-bold text-zinc-400">Email Desk</div>
                    <a href={`mailto:${GYM_INFO.email}`} className="text-xs font-bold text-white hover:text-amber-400 truncate block max-w-[180px]">
                      {GYM_INFO.email}
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white uppercase tracking-wide mb-2">
                  Training Hours
                </h3>
                <div className="space-y-1 text-xs text-zinc-300">
                  <div className="flex justify-between gap-8">
                    <span className="font-semibold text-zinc-400">Monday - Saturday:</span>
                    <span className="font-bold text-white">06:00 AM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-8">
                    <span className="font-semibold text-zinc-400">Sunday:</span>
                    <span className="font-bold text-amber-400">Special Open Sparring / Rest</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="bg-gradient-to-r from-emerald-950/80 to-zinc-900 border border-emerald-500/30 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400">
                  <MessageSquare className="w-6 h-6 fill-emerald-400 text-zinc-950" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase">Fastest Response</h4>
                  <p className="text-xs text-zinc-400">Direct connection with reception on WhatsApp</p>
                </div>
              </div>
              <button
                onClick={onOpenWhatsApp}
                className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold px-6 py-3 rounded-2xl text-xs uppercase tracking-wider transition-all shadow-lg cursor-pointer"
              >
                Message On WhatsApp
              </button>
            </div>

          </div>

          {/* Direct Quick Message Form */}
          <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-2">
              SEND A DIRECT MESSAGE
            </h3>
            <p className="text-xs text-zinc-400 mb-6">
              Fill out your details and our team will get back to you within 2 hours.
            </p>

            {formSubmitted ? (
              <div className="bg-zinc-950 p-8 rounded-2xl border border-amber-400/40 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-amber-400 mx-auto animate-bounce" />
                <h4 className="text-xl font-bold text-white uppercase">Message Received!</h4>
                <p className="text-xs text-zinc-300">
                  Thank you <strong className="text-amber-400">{formData.name}</strong>. Our Brave Gym coaching team will call you at <strong className="text-white">{formData.phone}</strong> shortly.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs text-amber-400 underline font-bold uppercase cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ali Khan"
                    className="w-full px-4 py-3 bg-zinc-950 border border-white/10 focus:border-amber-400 rounded-xl text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +92 300 1234567"
                    className="w-full px-4 py-3 bg-zinc-950 border border-white/10 focus:border-amber-400 rounded-xl text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                    Interest Area
                  </label>
                  <select
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-4 py-3 bg-zinc-950 border border-white/10 focus:border-amber-400 rounded-xl text-sm text-white outline-none"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Muay Thai / MMA">Muay Thai / MMA</option>
                    <option value="Boxing Class">Boxing Class</option>
                    <option value="Personal Training">Personal Training</option>
                    <option value="Fat Loss / Conditioning">Fat Loss / Conditioning</option>
                    <option value="Membership Plans">Membership Pricing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                    Your Message / Goal
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we help you reach your goals?"
                    className="w-full px-4 py-3 bg-zinc-950 border border-white/10 focus:border-amber-400 rounded-xl text-sm text-white outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-yellow-400 text-zinc-950 font-black py-4 rounded-2xl text-sm uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message Now</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
