// migrate.js
const mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();

// Connect DB
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL! Running migration...');

  const createUsers = `
    CREATE TABLE IF NOT EXISTS users (
      id INT PRIMARY KEY AUTO_INCREMENT,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role ENUM('admin', 'user') DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createBiodata = `
    CREATE TABLE IF NOT EXISTS biodata (
      id INT PRIMARY KEY AUTO_INCREMENT,
      user_id INT NOT NULL,
      full_name VARCHAR(255),
      position_applied VARCHAR(255),
      id_number VARCHAR(20),
      birth_date DATE,
      gender VARCHAR(10),
      religion VARCHAR(50),
      blood_type VARCHAR(3),
      marital_status VARCHAR(20),
      address_ktp TEXT,
      current_address TEXT,
      personal_email VARCHAR(255),
      phone_number VARCHAR(20),
      emergency_contact VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `;

  const createEducation = `
    CREATE TABLE IF NOT EXISTS education (
      id INT PRIMARY KEY AUTO_INCREMENT,
      biodata_id INT NOT NULL,
      level VARCHAR(50),
      institution VARCHAR(255),
      major VARCHAR(100),
      graduation_year YEAR,
      gpa DECIMAL(3,2),
      FOREIGN KEY (biodata_id) REFERENCES biodata(id) ON DELETE CASCADE
    );
  `;

  db.query(createUsers, err => {
    if (err) throw err;
    console.log('✅ users table created');
    db.query(createBiodata, err => {
      if (err) throw err;
      console.log('✅ biodata table created');
      db.query(createEducation, err => {
        if (err) throw err;
        console.log('✅ education table created');
        console.log('🎉 Migration completed successfully!');
        db.end();
      });
    });
  });
});
