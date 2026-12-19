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