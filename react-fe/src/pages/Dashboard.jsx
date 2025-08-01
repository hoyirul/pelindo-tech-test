// File: src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/axiosInterceptor';

export default function Dashboard() {
  const [biodataList, setBiodataList] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  const fetchBiodata = async () => {
    try {
      const res = await api.get('/biodata');
      setBiodataList(res.data.data);
    } catch (err) {
      setMessage({
        type: 'danger',
        text: err.response?.data?.message || 'Failed to load data',
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this biodata?')) return;
    try {
      await api.delete(`/biodata/${id}`);
      setBiodataList(prev => prev.filter(item => item.id !== id));
      setMessage({ type: 'success', text: 'Biodata deleted successfully' });
    } catch (err) {
      console.error(err);
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Failed to delete biodata' });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  useEffect(() => {
    fetchBiodata();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="text-success">Admin Dashboard</h3>
        <button onClick={handleLogout} className="btn btn-danger">Logout</button>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
          {message.text}
          <button type="button" className="btn-close" onClick={() => setMessage({ type: '', text: '' })}></button>
        </div>
      )}

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-success">
            <tr>
              <th>#</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>ID Number</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {biodataList.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No biodata available</td>
              </tr>
            ) : (
              biodataList.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.full_name}</td>
                  <td>{item.user_email}</td>
                  <td>{item.position_applied}</td>
                  <td>{item.id_number}</td>
                  <td>{item.phone_number}</td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => navigate('/biodata-form', { state: { item } })}
                    >
                      Edit
                    </button>
                    {item.id !== 1 && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
