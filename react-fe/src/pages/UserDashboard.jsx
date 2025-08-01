import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/axiosInterceptor';

export default function UserDashboard() {
  const [biodata, setBiodata] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  const fetchBiodata = async () => {
    try {
      const res = await api.get('/biodata');
      console.log(res.data.data);
      if (res.data.data.length > 0) {
        setBiodata(res.data.data[0]);
      } else {
        setBiodata(null);
      }
    } catch (err) {
      setMessage({
        type: 'danger',
        text: err.response?.data?.message || 'Failed to load data',
      });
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
        <h3 className="text-success">My Profile</h3>
        <button onClick={handleLogout} className="btn btn-danger">
          Logout
        </button>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
          {message.text}
          <button type="button" className="btn-close" onClick={() => setMessage({ type: '', text: '' })}></button>
        </div>
      )}

      {!biodata ? (
        <div className="text-center">
          <p className="text-muted">You have not submitted your biodata yet.</p>
          <button className="btn btn-success" onClick={() => navigate('/biodata-form')}>Create Biodata</button>
        </div>
      ) : (
        <div className="card shadow">
          <div className="card-body">
            <h4>{biodata.full_name}</h4>
            <p><strong>Position:</strong> {biodata.position_applied}</p>
            <p><strong>ID Number:</strong> {biodata.id_number}</p>
            <p><strong>Phone:</strong> {biodata.phone_number}</p>
            <p><strong>Email:</strong> {biodata.personal_email}</p>
            <p><strong>Birth Date:</strong> {biodata.birth_date}</p>
            <p><strong>Address:</strong> {biodata.address_ktp}</p>

            {biodata.education && biodata.education.length > 0 && (
              <div className="mt-3">
                <h6>Education</h6>
                <ul className="list-group">
                  {biodata.education.map((edu) => (
                    <li key={edu.id} className="list-group-item">
                      <strong>{edu.level}</strong> at {edu.institution} ({edu.graduation_year})
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              className="btn btn-primary w-100 mt-3"
              onClick={() => navigate('/biodata-form', { state: { item: biodata } })}
            >
              Edit My Biodata
            </button>
          </div>
        </div>
      )}
    </div>
  );
}