import React, { useState } from 'react';
import StudentCard from './StudentCard';
import './App.css';

/**
 * App Component
 * 
 * Demonstrates:
 * 1. State Management: useState for student records list and form inputs.
 * 2. Controlled Components: Form input values bound to React state.
 * 3. Event Handling: onChange for inputs, onSubmit for form handling, preventDefault() to prevent page reload.
 * 4. List Rendering: Rendering arrays using .map() with unique key props.
 * 5. Props: Passing name, age, and course data down to StudentCard components.
 */
function App() {
  // State to store the list of students (Task 3: Storing multiple records in an array)
  // Initialized with 2 sample students as shown in the assignment requirements/mockup
  const [students, setStudents] = useState([
    { id: 1, name: 'Rahul', age: 22, course: 'Java' },
    { id: 2, name: 'Priya', age: 21, course: 'React' },
  ]);

  // State for controlled form inputs (Task 4 & Task 5)
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('Java');

  // Handle form submission (Task 5: onSubmit, preventDefault)
  const handleAddStudent = (e) => {
    // Prevent the default browser behavior of refreshing the page on form submission
    e.preventDefault();

    // Validation: ensure required inputs are not empty
    if (!name.trim() || !age) {
      alert('Please enter both student name and age.');
      return;
    }

    // Create a new student object
    const newStudent = {
      id: Date.now(), // Generate a unique id based on timestamp
      name: name.trim(),
      age: Number(age),
      course: course,
    };

    // Update students state immutably by spreading the existing array and appending new student
    setStudents((prevStudents) => [...prevStudents, newStudent]);

    // Reset form fields to initial state
    setName('');
    setAge('');
    setCourse('Java');
  };

  return (
    <div className="app-container">
      <div className="card-wrapper">
        {/* Header */}
        <header className="header">
          <h1 className="main-title">Student Management System</h1>
          <p className="subtitle">Illustrative working example of the expected functionality.</p>
        </header>

        {/* Task 4 & Task 5: Add Student Form */}
        <section className="form-section">
          <h2 className="section-title">Add New Student</h2>
          <form onSubmit={handleAddStudent} className="student-form">
            {/* Student Name (Text Input) */}
            <input
              type="text"
              placeholder="Enter student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              required
            />

            {/* Age (Number Input) */}
            <input
              type="number"
              placeholder="Enter age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="form-input"
              min="1"
              max="120"
              required
            />

            {/* Course (Dropdown: Java, React, Python) */}
            <div className="select-wrapper">
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="form-select"
              >
                <option value="Java">Java</option>
                <option value="React">React</option>
                <option value="Python">Python</option>
              </select>
            </div>

            {/* Submit Button */}
            <button type="submit" className="submit-btn">
              Add Student
            </button>
          </form>
        </section>

        {/* Student List Display Section */}
        <section className="list-section">
          <h2 className="section-title">
            Student List ({students.length})
          </h2>

          <div className="student-list">
            {students.length > 0 ? (
              students.map((student) => (
                <StudentCard
                  key={student.id}
                  name={student.name}
                  age={student.age}
                  course={student.course}
                />
              ))
            ) : (
              <p className="empty-message">No students added yet.</p>
            )}
          </div>

          <p className="footer-hint">
            Try adding a student to see how the list updates dynamically.
          </p>
        </section>
      </div>
    </div>
  );
}

export default App;
