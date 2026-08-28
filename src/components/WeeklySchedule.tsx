import React, { useState } from 'react';
import { Calendar, Clock, User, ArrowRight, Sparkles, Filter } from 'lucide-react';
import { WEEKLY_SCHEDULE } from '../data/gymData';

interface WeeklyScheduleProps {
  onBookTrial: (selectedClass?: string) => void;
}

export const WeeklySchedule: React.FC<WeeklyScheduleProps> = ({ onBookTrial }) => {
  const [selectedDay, setSelectedDay] = useState<string>('Monday');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const filteredSlots = WEEKLY_SCHEDULE.filter((slot) => slot.day === selectedDay);

  return (
    <section id="schedule" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Calendar className="w-3.5 h-3.5" />
            <span>Weekly Training Board</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            CLASS TIMINGS & SCHEDULE
          </h2>
          <p className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">
            Select a day to view upcoming combat, strength, and conditioning rounds
          </p>
        </div>

        {/* Day selector tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                selectedDay === day
                  ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-zinc-950 shadow-[0_0_20px_rgba(245,158,11,0.3)] scale-105'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-white/5'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Schedule Slots Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredSlots.map((slot, idx) => (
            <div
              key={idx}
              className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 hover:border-amber-400/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:bg-zinc-900/90 group"
            >
              <div>
                {/* Time & Category Tag */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold">
                    <Clock className="w-4 h-4" />
                    <span>{slot.time}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 bg-zinc-950 px-2 py-0.5 rounded border border-white/5">
                    {slot.category}
                  </span>
                </div>

                {/* Class Title */}
                <h3 className="text-xl font-extrabold text-white uppercase tracking-wider group-hover:text-amber-400 transition-colors mb-2">
                  {slot.className}
                </h3>

                {/* Coach Name */}
                <div className="flex items-center gap-2 text-xs text-zinc-400 mb-6">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>Lead Coach: <strong className="text-zinc-200">{slot.coach}</strong></span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onBookTrial(slot.className)}
                className="w-full bg-zinc-800 hover:bg-amber-400 text-zinc-200 hover:text-zinc-950 font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Reserve Seat</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
