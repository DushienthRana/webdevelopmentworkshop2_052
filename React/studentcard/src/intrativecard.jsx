import React, { useState } from 'react';

export function FlipStudentCard({
  name,
  rollNo,
  course,
  bloodGroup,
  emergencyPhone,
  address,
  avatar,
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      onClick={() => setFlipped(!flipped)}
      className="w-72 h-44 cursor-pointer select-none"
      title="Click to flip"
    >
      {!flipped ? (
        /* Front Side */
        <div className="w-full h-full bg-gradient-to-br from-blue-700 to-indigo-800 text-white rounded-2xl p-5 shadow-lg flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-blue-200">
                Student ID Card
              </p>
              <h3 className="text-lg font-bold mt-0.5">{name}</h3>
              <p className="text-xs text-blue-100">{course}</p>
            </div>
            <img
              src={avatar}
              alt={name}
              className="w-14 h-14 rounded-lg border-2 border-white/70 object-cover bg-white"
            />
          </div>
          <div className="flex justify-between items-end text-xs">
            <span className="font-mono bg-white/20 px-2 py-0.5 rounded">
              {rollNo}
            </span>
            <span className="text-blue-200 text-[10px]">Click to flip ↻</span>
          </div>
        </div>
      ) : (
        /* Back Side */
        <div className="w-full h-full bg-white text-gray-800 rounded-2xl p-5 shadow-lg border border-gray-200 flex flex-col justify-between">
          <div className="space-y-1.5 text-xs">
            <p className="font-bold text-indigo-700 uppercase tracking-wide text-[10px]">
              Emergency Information
            </p>
            <p>
              <span className="text-gray-400">Blood Group:</span>{' '}
              <span className="font-semibold text-red-600">{bloodGroup}</span>
            </p>
            <p>
              <span className="text-gray-400">Emergency Ph:</span>{' '}
              <span className="font-semibold">{emergencyPhone}</span>
            </p>
            <p>
              <span className="text-gray-400">Address:</span> {address}
            </p>
          </div>
          <div className="text-right text-[10px] text-gray-400">
            Click to flip back ↺
          </div>
        </div>
      )}
    </div>
  );
~}