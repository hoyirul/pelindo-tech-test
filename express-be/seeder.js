const db = require('./db');
const bcrypt = require('bcryptjs');

// Dummy users
const users = [
  {
    email: 'admin@test.com',
    password: bcrypt.hashSync('password', 8),
    role: 'admin'
  },
  {
    email: 'user@test.com',
    password: bcrypt.hashSync('password', 8),
    role: 'user'
  }
];

// Dummy biodata (only for user@test.com)
const biodata = {
  position_applied: 'Frontend Developer',
  full_name: 'John Doe',
  id_number: '1234567890123456',
  birth_date: '2000-01-01',
  gender: 'MALE',
  religion: 'Islam',
  blood_type: 'O',
  marital_status: 'Single',
  address_ktp: 'Malang, East Java',
  current_address: 'Malang',
  personal_email: 'john.doe@test.com',
  phone_number: '081234567890',
  emergency_contact: 'Ibu'
};

// Dummy education
const education = {
  level: 'Bachelor',
  institution: 'Politeknik Negeri Malang',
  major: 'Informatics Engineering',
  graduation_year: 2025,
  gpa: 3.85
};

async function seed() {
  try {
    // Insert users
    await db.promise().query('DELETE FROM education');
    await db.promise().query('DELETE FROM biodata');
    await db.promise().query('DELETE FROM users');

    for (let user of users) {
      await db.promise().query(
        'INSERT INTO users (email, password, role) VALUES (?, ?, ?)',
        [user.email, user.password, user.role]
      );
    }

    // Get user ID for user@test.com
    const [userRows] = await db.promise().query(
      'SELECT id FROM users WHERE email = ?',
      ['user@test.com']
    );
    const userId = userRows[0].id;

    // Insert biodata
    await db.promise().query(`
      INSERT INTO biodata (
        user_id, position_applied, full_name, id_number, birth_date, gender,
        religion, blood_type, marital_status, address_ktp, current_address,
        personal_email, phone_number, emergency_contact
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        biodata.position_applied,
        biodata.full_name,
        biodata.id_number,
        biodata.birth_date,
        biodata.gender,
        biodata.religion,
        biodata.blood_type,
        biodata.marital_status,
        biodata.address_ktp,
        biodata.current_address,
        biodata.personal_email,
        biodata.phone_number,
        biodata.emergency_contact
      ]
    );

    // Get biodata ID
    const [biodataRows] = await db.promise().query(
      'SELECT id FROM biodata WHERE user_id = ?',
      [userId]
    );
    const biodataId = biodataRows[0].id;

    // Insert education
    await db.promise().query(
      `INSERT INTO education (
        biodata_id, level, institution, major, graduation_year, gpa
      ) VALUES (?, ?, ?, ?, ?, ?)`,
      [
        biodataId,
        education.level,
        education.institution,
        education.major,
        education.graduation_year,
        education.gpa
      ]
    );

    console.log('✅ Seed completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding database:', err);
    process.exit(1);
  }
}

seed();
