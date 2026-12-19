import React from 'react';

export function HorizontalStudentCard({ name, rollNo, course, attendance, avatar }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:bg-gray-50 transition">
      <div className="flex items-center gap-4">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-full object-cover border"
        />
        <div>
          <h4 className="font-semibold text-gray-800">{name}</h4>
          <p className="text-xs text-gray-500">
            {rollNo} • {course}
          </p>
        </div>
      </div>

      <div className="text-right">
        <span className="text-xs text-gray-400 block">Attendance</span>
        <span
          className={`text-sm font-bold ${
            attendance >= 75 ? 'text-green-600' : 'text-red-500'
          }`}
        >
          {attendance}%
        </span>
      </div>
    </div>
  );
}