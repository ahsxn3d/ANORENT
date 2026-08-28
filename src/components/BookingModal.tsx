import React, { useState } from 'react';
import { X, CheckCircle2, Shield, Calendar, Clock, User, Phone, MessageSquare, Sparkles } from 'lucide-react';
import { GYM_INFO, BENTO_CLASSES } from '../data/gymData';
import { ButterButton } from './ButterButton';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultClass?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  defaultClass = 'Muay Thai'
}) => {
  const [selectedClass, setSelectedClass] = useState<string>(defaultClass);
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [date, setDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [timeSlot, setTimeSlot] = useState<string>('05:00 PM - Evening Session');
  const [level, setLevel] = useState<string>('Complete Beginner');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleWhatsAppConfirm = () => {
    const text = `*FREE TRIAL BOOKING - BRAVE GYM*\n\n` +
      `👤 *Name:* ${name}\n` +
      `📞 *Phone:* ${phone}\n` +
      `🥊 *Class:* ${selectedClass}\n` +
      `📅 *Date:* ${date}\n` +
      `⏰ *Time Slot:* ${timeSlot}\n` +
      `⚡ *Experience Level:* ${level}\n\n` +
      `Please confirm my free trial pass for Packages Mall, Lahore!`;

    const url = `https://wa.me/${GYM_INFO.rawPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-zinc-900 border border-amber-400/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden text-zinc-100 max-h-[90vh] overflow-y-auto custom-scrollbar">
        
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Modal Title */}
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-amber-500 text-zinc-950 font-black">
                <Shield className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">
                  BOOK FREE TRIAL SESSION
                </h3>
                <p className="font-sans text-xs text-amber-500 font-bold uppercase tracking-widest">
                  Brave Gym • Packages Mall, Lahore
                </p>
              </div>
            </div>

            <p className="font-sans text-xs text-zinc-400 mb-6 border-b border-white/10 pb-4 font-normal">
              Select your class module and date to reserve a complimentary 1-on-1 trial pass.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div>
                <label className="block font-sans text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Usman Malik"
                    className="w-full pl-10 pr-4 py-3 bg-zinc-950 border border-white/10 focus:border-amber-500 rounded-xl font-sans text-sm text-white outline-none"
                  />
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div>
                <label className="block font-sans text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
                  WhatsApp Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +92 322 5133336"
                    className="w-full pl-10 pr-4 py-3 bg-zinc-950 border border-white/10 focus:border-amber-500 rounded-xl font-sans text-sm text-white outline-none"
                  />
                </div>
              </div>

              {/* Class Selection */}
              <div>
                <label className="block font-sans text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
                  Select Class Module *
                </label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-white/10 focus:border-amber-500 rounded-xl font-sans text-sm text-white outline-none"
                >
                  {BENTO_CLASSES.map((cls) => (
                    <option key={cls.id} value={cls.name}>
                      {cls.name} ({cls.category})
                    </option>
                  ))}
                  <option value="Personal Training Consultation">1-on-1 Personal Training Consultation</option>
                </select>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-sans text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-3 bg-zinc-950 border border-white/10 focus:border-amber-500 rounded-xl font-sans text-xs text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
                    Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-3 bg-zinc-950 border border-white/10 focus:border-amber-500 rounded-xl font-sans text-xs text-white outline-none"
                  >
                    <option value="07:00 AM - Morning Batch">07:00 AM - Morning Batch</option>
                    <option value="05:00 PM - Evening Batch">05:00 PM - Evening Batch</option>
                    <option value="07:00 PM - Prime Combat Round">07:00 PM - Prime Combat Round</option>
                  </select>
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <label className="block font-sans text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
                  Experience Level
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-white/10 focus:border-amber-500 rounded-xl font-sans text-sm text-white outline-none"
                >
                  <option value="Complete Beginner">First Time / Complete Beginner (Scaled Track)</option>
                  <option value="Intermediate">Intermediate (6+ months training)</option>
                  <option value="Advanced Athlete">Advanced / Fighter Level</option>
                </select>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <ButterButton
                  type="submit"
                  variant="amber"
                  size="lg"
                  className="w-full mt-2"
                >
                  Confirm Free Trial Reservation
                </ButterButton>
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation Pass Screen */
          <div className="text-center py-4 space-y-6">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 border-2 border-amber-500 text-amber-500 flex items-center justify-center mx-auto animate-pulse">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 font-sans text-[10px] font-bold uppercase tracking-widest mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>TRIAL PASS GENERATED</span>
              </div>
              <h3 className="font-display font-black text-3xl text-white uppercase tracking-tight">
                VIP SESSION RESERVED!
              </h3>
              <p className="font-sans text-xs text-zinc-400 mt-1">
                Welcome to Brave Gym, <strong className="text-white">{name}</strong>.
              </p>
            </div>

            {/* Pass Summary Ticket */}
            <div className="bg-zinc-950 p-5 rounded-2xl border border-amber-500/30 text-left space-y-2 font-sans text-xs">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-zinc-400">Class:</span>
                <span className="font-bold text-amber-500">{selectedClass}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-zinc-400">Scheduled Date:</span>
                <span className="font-bold text-white">{date}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-zinc-400">Time:</span>
                <span className="font-bold text-white">{timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Location:</span>
                <span className="font-bold text-white">Packages Mall, Walton Rd, Lahore</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <ButterButton
                variant="emerald"
                size="lg"
                icon={<MessageSquare className="w-4 h-4 fill-white" />}
                onClick={handleWhatsAppConfirm}
                className="w-full"
              >
                Send Confirmation To Reception WhatsApp
              </ButterButton>

              <ButterButton
                variant="dark"
                size="md"
                onClick={onClose}
                className="w-full"
              >
                Close Pass Summary
              </ButterButton>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
