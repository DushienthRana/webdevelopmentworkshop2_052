import React from 'react';
import './StudentCard.css';

export function SimpleStudentCard({ name, rollNo, branch, avatar }) {
  return (
    <div className="student-card">
      <img src={avatar} alt={name} className="student-avatar" />
      <h3 className="student-name">{name}</h3>
      <p className="student-branch">{branch}</p>
      <span className="student-roll">Roll No: {rollNo}</span>
    </div>
  );
}

/* StudentCard.css */
.student-card {
  width: 240px;
  padding: 20px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  font-family: sans-serif;
}
.student-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 12px;
}
.student-name { margin: 0 0 4px; color: #111827; font-size: 18px; }
.student-branch { margin: 0 0 10px; color: #6b7280; font-size: 14px; }
.student-roll {
  display: inline-block;
  padding: 4px 10px;
  background: #eef2ff;
  color: #4f46e5;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}