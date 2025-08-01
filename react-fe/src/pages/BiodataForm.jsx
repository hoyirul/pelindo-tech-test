// File: src/pages/BiodataForm.jsx
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../utils/axiosInterceptor';

export default function BiodataForm() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const isEdit = !!state?.item;

  const [form, setForm] = useState({
    full_name: '',
    position_applied: '',
    id_number: '',
    birth_date: '',
    gender: '',
    religion: '',
    blood_type: '',
    marital_status: '',
    address_ktp: '',
    current_address: '',
    personal_email: '',
    phone_number: '',
    emergency_contact: '',
    education: [
      { level: '', institution: '', major: '', graduation_year: '', gpa: '' }
    ],
  });

  useEffect(() => {
    if (isEdit) {
      const data = { ...state.item };
      if (!data.education || data.education.length === 0) {
        data.education = [{ level: '', institution: '', major: '', graduation_year: '', gpa: '' }];
      }
      setForm(data);
    }
  }, [state, isEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEducationChange = (idx, e) => {
    const newEdu = [...form.education];
    newEdu[idx][e.target.name] = e.target.value;
    setForm({ ...form, education: newEdu });
  };

  const addEducation = () => {
    setForm({
      ...form,
      education: [...form.education, { level: '', institution: '', major: '', graduation_year: '', gpa: '' }],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await api.put(`/biodata/${form.id}`, form);
      } else {
        await api.post('/biodata', form);
      }
      navigate('/user');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Failed to save data');
    }
  };

  return (
    <div className="container py-4">
      <h3 className="text-success mb-4">{isEdit ? 'Edit' : 'Create'} Biodata</h3>

      <form onSubmit={handleSubmit}>
        {isEdit && <input type="hidden" name="id" value={form.id} />}

        <h5 className="mb-3">Personal Information</h5>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Full Name</label>
            <input className="form-control" name="full_name" value={form.full_name} onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Position Applied</label>
            <input className="form-control" name="position_applied" value={form.position_applied} onChange={handleChange} required />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">ID Number</label>
            <input className="form-control" name="id_number" value={form.id_number} onChange={handleChange} />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Birth Date</label>
            <input className="form-control" name="birth_date" type="date" value={form.birth_date} onChange={handleChange} />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Gender</label>
            <select className="form-select" name="gender" value={form.gender} onChange={handleChange}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Religion</label>
            <input className="form-control" name="religion" value={form.religion} onChange={handleChange} />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Blood Type</label>
            <select className="form-select" name="blood_type" value={form.blood_type} onChange={handleChange}>
              <option value="">Select Blood Type</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="AB">AB</option>
              <option value="O">O</option>
            </select>
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Marital Status</label>
            <input className="form-control" name="marital_status" value={form.marital_status} onChange={handleChange} />
          </div>

          <div className="col-md-12 mb-3">
            <label className="form-label">Address (KTP)</label>
            <input className="form-control" name="address_ktp" value={form.address_ktp} onChange={handleChange} />
          </div>
          <div className="col-md-12 mb-3">
            <label className="form-label">Current Address</label>
            <input className="form-control" name="current_address" value={form.current_address} onChange={handleChange} />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Email</label>
            <input className="form-control" name="personal_email" value={form.personal_email} onChange={handleChange} />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Phone Number</label>
            <input className="form-control" name="phone_number" value={form.phone_number} onChange={handleChange} />
          </div>

          <div className="col-md-12 mb-3">
            <label className="form-label">Emergency Contact</label>
            <input className="form-control" name="emergency_contact" value={form.emergency_contact} onChange={handleChange} />
          </div>
        </div>

        <hr />
        <h5 className="mt-4">Education</h5>
        {form.education.map((edu, idx) => (
          <div key={idx} className="row mb-2">
            <div className="col-md-3">
              <label className="form-label">Level</label>
              <input className="form-control" name="level" value={edu.level} onChange={(e) => handleEducationChange(idx, e)} />
            </div>
            <div className="col-md-3">
              <label className="form-label">Institution</label>
              <input className="form-control" name="institution" value={edu.institution} onChange={(e) => handleEducationChange(idx, e)} />
            </div>
            <div className="col-md-2">
              <label className="form-label">Major</label>
              <input className="form-control" name="major" value={edu.major} onChange={(e) => handleEducationChange(idx, e)} />
            </div>
            <div className="col-md-2">
              <label className="form-label">Graduation Year</label>
              <input className="form-control" name="graduation_year" value={edu.graduation_year} onChange={(e) => handleEducationChange(idx, e)} />
            </div>
            <div className="col-md-2">
              <label className="form-label">GPA</label>
              <input className="form-control" name="gpa" value={edu.gpa} onChange={(e) => handleEducationChange(idx, e)} />
            </div>
          </div>
        ))}
        <button type="button" className="btn btn-outline-success mb-4" onClick={addEducation}>
          + Add Education
        </button>

        <div className="text-end">
          <button type="button" className="btn btn-secondary me-2" onClick={() => navigate('/user')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-success">
            {isEdit ? 'Update' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  );
}
