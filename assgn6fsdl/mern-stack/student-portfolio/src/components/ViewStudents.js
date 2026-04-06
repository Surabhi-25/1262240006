import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ViewStudents() {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '', course: '' });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios.get('http://localhost:3000/student/view').then(res => setStudents(res.data));
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure? Do you want to delete this record?")) {
      axios.delete(`http://localhost:3000/student/delete/${id}`).then(() => {
        alert("Record Deleted Successfully");
        fetchStudents();
      });
    }
  };

  const startEdit = (student) => {
    setEditingId(student._id);
    setEditForm({ name: student.name, email: student.email, course: student.course });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:3000/student/update/${editingId}`, editForm).then(() => {
      alert("Record Updated Successfully");
      setEditingId(null);
      fetchStudents();
    });
  };

  return (
    <div style={{ background: '#0a0a0a', padding: '20px', borderRadius: '15px', border: '1px solid #222' }}>
      <h3 style={{ color: '#38bdf8', marginBottom: '20px' }}>Database Records</h3>
      
      {/* Edit Form (Only shows when an Edit button is clicked) */}
      {editingId && (
        <div style={{ background: '#111', padding: '20px', marginBottom: '20px', borderRadius: '10px', border: '1px solid #38bdf8' }}>
          <h4 style={{ color: '#38bdf8' }}>Update Student Info</h4>
          <form onSubmit={handleUpdate}>
            <input value={editForm.name} style={styles.input} onChange={e => setEditForm({...editForm, name: e.target.value})} />
            <input value={editForm.course} style={styles.input} onChange={e => setEditForm({...editForm, course: e.target.value})} />
            <button type="submit" style={styles.updateBtn}>Update Record</button>
            <button onClick={() => setEditingId(null)} style={styles.cancelBtn}>Cancel</button>
          </form>
        </div>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccc' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #222', textAlign: 'left' }}>
            <th style={{ padding: '15px' }}>DETAILS</th>
            <th style={{ padding: '15px' }}>COURSE</th>
            <th style={{ padding: '15px', textAlign: 'right' }}>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id} style={{ borderBottom: '1px solid #111' }}>
              <td style={{ padding: '15px' }}>{s.name} <br/><span style={{fontSize:'0.8rem', color:'#555'}}>{s.email}</span></td>
              <td style={{ padding: '15px' }}>{s.course}</td>
              <td style={{ padding: '15px', textAlign: 'right' }}>
                <button onClick={() => startEdit(s)} style={styles.editBtn}>Edit</button>
                <button onClick={() => deleteStudent(s._id)} style={styles.deleteBtn}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  input: { backgroundColor: '#000', border: '1px solid #333', color: '#fff', padding: '8px', marginRight: '10px', borderRadius: '4px' },
  updateBtn: { background: '#38bdf8', color: '#000', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  cancelBtn: { background: 'transparent', color: '#555', border: 'none', marginLeft: '10px', cursor: 'pointer' },
  editBtn: { background: 'transparent', color: '#38bdf8', border: '1px solid #38bdf8', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '5px' },
  deleteBtn: { background: 'transparent', color: '#ff4d4d', border: '1px solid #ff4d4d', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }
};

export default ViewStudents;