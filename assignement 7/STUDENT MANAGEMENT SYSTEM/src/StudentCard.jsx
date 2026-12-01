import React from 'react';

/**
 * StudentCard Component
 * 
 * Demonstrates:
 * 1. Component Creation: A reusable functional component.
 * 2. Props: Receives name, age, and course from the parent (App) component.
 * 3. Parent-to-Child Communication: Displays data passed down from App.jsx.
 */
function StudentCard({ name, age, course }) {
  return (
    <div className="student-card">
      <h3 className="student-name">{name}</h3>
      <p className="student-details">
        Age: {age} | Course: {course}
      </p>
    </div>
  );
}

export default StudentCard;
