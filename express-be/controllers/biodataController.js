const db = require('../db');
const { successResponse, errorResponse } = require('../utils/response');

exports.createBiodata = (req, res) => {
  const {
    position_applied, full_name, id_number, birth_date, gender, religion,
    blood_type, marital_status, address_ktp, current_address,
    personal_email, phone_number, emergency_contact, education
  } = req.body;
  const user_id = req.user.id;

  const biodataSql = `
    INSERT INTO biodata (
      user_id, position_applied, full_name, id_number, birth_date, gender, religion,
      blood_type, marital_status, address_ktp, current_address, personal_email,
      phone_number, emergency_contact
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const biodataValues = [
    user_id, position_applied, full_name, id_number, birth_date, gender, religion,
    blood_type, marital_status, address_ktp, current_address, personal_email,
    phone_number, emergency_contact
  ];

  db.query(biodataSql, biodataValues, (err, result) => {
    if (err) return errorResponse(res, 'Failed to create biodata', 500, err);
    const biodata_id = result.insertId;

    if (!education || !Array.isArray(education) || education.length === 0) {
      return successResponse(res, 'Biodata created successfully', { id: biodata_id });
    }

    const educationSql = `
      INSERT INTO education (biodata_id, level, institution, major, graduation_year, gpa)
      VALUES ?`;

    const educationValues = education.map(e => [
      biodata_id, e.level, e.institution, e.major, e.graduation_year, e.gpa
    ]);

    db.query(educationSql, [educationValues], (err2) => {
      if (err2) return errorResponse(res, 'Biodata saved but education failed', 500, err2);
      return successResponse(res, 'Biodata and education created successfully', { id: biodata_id });
    });
  });
};

exports.getBiodata = (req, res) => {
  const user = req.user;

  // Admin sees all, user sees own data
  let sql = `
    SELECT 
      b.*, u.email AS user_email,
      e.id AS edu_id, e.level, e.institution, e.major, e.graduation_year, e.gpa
    FROM biodata b
    JOIN users u ON b.user_id = u.id
    LEFT JOIN education e ON b.id = e.biodata_id
  `;

  const params = [];

  if (user.role !== 'admin') {
    sql += ' WHERE b.user_id = ?';
    params.push(user.id);
  }

  sql += ' ORDER BY b.id DESC'; // optional: sort terbaru di atas

  db.query(sql, params, (err, rows) => {
    if (err) return errorResponse(res, 'Failed to fetch biodata', 500, err);

    const result = {};

    rows.forEach(row => {
      if (!result[row.id]) {
        result[row.id] = {
          id: row.id,
          user_id: row.user_id,
          full_name: row.full_name,
          position_applied: row.position_applied,
          id_number: row.id_number,
          birth_date: row.birth_date,
          gender: row.gender,
          religion: row.religion,
          blood_type: row.blood_type,
          marital_status: row.marital_status,
          address_ktp: row.address_ktp,
          current_address: row.current_address,
          personal_email: row.personal_email,
          phone_number: row.phone_number,
          emergency_contact: row.emergency_contact,
          created_at: row.created_at,
          user_email: row.user_email,
          education: []
        };
      }

      if (row.edu_id) {
        result[row.id].education.push({
          id: row.edu_id,
          level: row.level,
          institution: row.institution,
          major: row.major,
          graduation_year: row.graduation_year,
          gpa: row.gpa
        });
      }
    });

    return successResponse(res, 'Biodata fetched successfully', Object.values(result));
  });
};

exports.updateBiodata = (req, res) => {
  const { id } = req.params;
  const {
    full_name, position_applied, id_number, birth_date,
    gender, religion, blood_type, marital_status,
    address_ktp, current_address, personal_email,
    phone_number, emergency_contact, education
  } = req.body;

  const biodataSql = `
    UPDATE biodata SET
      full_name = ?, position_applied = ?, id_number = ?, birth_date = ?,
      gender = ?, religion = ?, blood_type = ?, marital_status = ?,
      address_ktp = ?, current_address = ?, personal_email = ?,
      phone_number = ?, emergency_contact = ?
    WHERE id = ?
  `;

  db.query(biodataSql, [
    full_name, position_applied, id_number, birth_date,
    gender, religion, blood_type, marital_status,
    address_ktp, current_address, personal_email,
    phone_number, emergency_contact, id
  ], (err) => {
    if (err) return errorResponse(res, 'Failed to update biodata', 500, err);

    db.query('DELETE FROM education WHERE biodata_id = ?', [id], (delErr) => {
      if (delErr) return errorResponse(res, 'Failed to clear education', 500, delErr);

      if (education && education.length > 0) {
        const eduValues = education.map(e => [
          id,
          e.level || '',
          e.institution || '',
          e.major || '',
          e.graduation_year || '',
          e.gpa || ''
        ]);

        db.query(
          'INSERT INTO education (biodata_id, level, institution, major, graduation_year, gpa) VALUES ?',
          [eduValues],
          (eduErr) => {
            if (eduErr) return errorResponse(res, 'Failed to insert education', 500, eduErr);
            return successResponse(res, 'Biodata updated successfully');
          }
        );
      } else {
        return successResponse(res, 'Biodata updated (no education)');
      }
    });
  });
};

exports.deleteBiodata = (req, res) => {
  const id = req.params.id;
  const user = req.user;

  let sql = 'SELECT * FROM biodata WHERE id = ?';
  let params = [id];

  if (user.role !== 'admin') {
    sql += ' AND user_id = ?';
    params.push(user.id);
  }

  db.query(sql, params, (err, result) => {
    if (err) return errorResponse(res, 'Database error', 500, err);
    if (result.length === 0) {
      return errorResponse(res, 'Forbidden: You are not allowed to delete this biodata', 403);
    }

    db.query('DELETE FROM education WHERE biodata_id = ?', [id], (err2) => {
      if (err2) return errorResponse(res, 'Failed to delete education records', 500, err2);

      db.query('DELETE FROM biodata WHERE id = ?', [id], (err3) => {
        if (err3) return errorResponse(res, 'Failed to delete biodata', 500, err3);
        return successResponse(res, 'Biodata and related education records deleted successfully');
      });
    });
  });
};




