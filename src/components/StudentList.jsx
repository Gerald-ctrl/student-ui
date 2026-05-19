import { useState } from 'react';
import axios from 'axios';

// PART 4 - Pass Props to Components
function StudentList({ students, fetchStudents, setEditingStudent }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      setDeletingId(null);
      fetchStudents();
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  return (
    <div className="student-list">
      {students.length === 0 ? (
        <p className="no-data">No student records found.</p>
      ) : (
        <table className="styled-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Course</th>
              <th>Year</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>{student.year}</td>
                <td>{student.email}</td>
                <td className="actions-cell">
                  {deletingId === student._id ? (
                    <div className="confirm-dialog">
                      <span className="confirm-text">Delete?</span>
                      <button 
                        className="btn btn-confirm" 
                        onClick={() => handleDelete(student._id)}
                      >
                        Yes
                      </button>
                      <button 
                        className="btn btn-cancel" 
                        onClick={() => setDeletingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* PART 5 - Add Edit Button */}
                      <button 
                        className="btn btn-edit" 
                        onClick={() => setEditingStudent(student)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-delete" 
                        onClick={() => setDeletingId(student._id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
