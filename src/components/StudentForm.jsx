import { useState, useEffect } from 'react';
import axios from 'axios';

// PART 4 - Pass Props to Components
function StudentForm({ fetchStudents, editingStudent, setEditingStudent }) {
  const [formData, setFormData] = useState({
    name: '',
    course: '',
    year: '',
    email: ''
  });

  // Populate form when editingStudent changes
  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        course: editingStudent.course,
        year: editingStudent.year,
        email: editingStudent.email
      });
    } else {
      setFormData({ name: '', course: '', year: '', email: '' });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStudent) {
        // PART 6 - Implement PUT Request
        await axios.put(`http://localhost:5000/api/students/${editingStudent._id}`, formData);
        setEditingStudent(null);
      } else {
        await axios.post('http://localhost:5000/api/students', formData);
      }
      setFormData({ name: '', course: '', year: '', email: '' });
      fetchStudents();
    } catch (error) {
      console.error('Error saving student:', error);
    }
  };

  const handleCancel = () => {
    setEditingStudent(null);
    setFormData({ name: '', course: '', year: '', email: '' });
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name</label>
        <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
          placeholder="Enter full name"
        />
      </div>
      <div className="form-group">
        <label>Course</label>
        <input 
          type="text" 
          name="course" 
          value={formData.course} 
          onChange={handleChange} 
          required 
          placeholder="e.g. BSIT"
        />
      </div>
      <div className="form-group">
        <label>Year</label>
        <input 
          type="number" 
          name="year" 
          value={formData.year} 
          onChange={handleChange} 
          required 
          placeholder="e.g. 3"
          min="1"
          max="5"
        />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange} 
          required 
          placeholder="student@example.com"
        />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingStudent ? 'Update Student' : 'Add Student'}
        </button>
        {editingStudent && (
          <button type="button" className="btn btn-secondary" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
