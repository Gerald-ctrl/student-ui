import { useState, useEffect } from 'react';
import axios from 'axios';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import './index.css';

function App() {
  const [students, setStudents] = useState([]);
  // PART 3 - Implement Edit State in React
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Management System</h1>
        <p>Laboratory Activity 06</p>
      </header>
      <main className="app-main">
        <section className="form-section">
          <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
          <StudentForm 
            fetchStudents={fetchStudents} 
            editingStudent={editingStudent} 
            setEditingStudent={setEditingStudent} 
          />
        </section>
        <section className="list-section">
          <h2>Student Records</h2>
          <StudentList 
            students={students} 
            fetchStudents={fetchStudents} 
            setEditingStudent={setEditingStudent} 
          />
        </section>
      </main>
    </div>
  );
}

export default App;
