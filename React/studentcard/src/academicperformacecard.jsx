import React from 'react';

export function AcademicStudentCard({
  name,
  rollNo,
  semester,
  cgpa,
  attendance,
  avatar,
}) {
  return (
    <div className="max-w-xs w-full bg-white rounded-2xl p-5 shadow-md border border-gray-100">
      <div className="flex items-center gap-3 mb-4">
        <img src={avatar} alt={name} className="w-12 h-12 rounded-full" />
        <div>
          <h3 className="font-bold text-gray-800">{name}</h3>
          <p className="text-xs text-gray-500">
            {rollNo} • Sem {semester}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-indigo-50 p-3 rounded-xl text-center">
          <p className="text-xs text-indigo-500 font-medium">CGPA</p>
          <p className="text-xl font-bold text-indigo-700">{cgpa}</p>
        </div>
        <div className="bg-emerald-50 p-3 rounded-xl text-center">
          <p className="text-xs text-emerald-600 font-medium">Attendance</p>
          <p className="text-xl font-bold text-emerald-700">{attendance}%</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Course Progress</span>
          <span>{attendance}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all"
            style={{ width: `${attendance}%` }}
          />
        </div>
      </div>
    </div>
  );
}