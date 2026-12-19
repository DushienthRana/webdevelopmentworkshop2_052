import React from 'react';

export function DarkStudentCard({ name, rollNo, course, batch, avatar }) {
  return (
    <div className="max-w-xs w-full rounded-2xl p-6 bg-slate-900 text-white border border-slate-700/60 shadow-2xl relative overflow-hidden">
      {/* Subtle Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <img
          src={avatar}
          alt={name}
          className="w-20 h-20 rounded-full border-2 border-cyan-400 p-0.5 mb-3 object-cover"
        />
        <h3 className="text-lg font-bold tracking-wide">{name}</h3>
        <p className="text-xs text-cyan-400 font-medium uppercase tracking-wider mt-1">
          {course}
        </p>

        <div className="w-full border-t border-slate-700 my-4" />

        <div className="w-full flex justify-between text-xs text-slate-400">
          <div>
            <span className="block text-slate-500">Roll Number</span>
            <span className="text-slate-200 font-semibold">{rollNo}</span>
          </div>
          <div className="text-right">
            <span className="block text-slate-500">Batch</span>
            <span className="text-slate-200 font-semibold">{batch}</span>
          </div>
        </div>
      </div>
    </div>
  );
}