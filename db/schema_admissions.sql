-- Talimul Quran Girls' Dakhil Madrasah
-- Online Admission & Circular Database Schema (MySQL 8.0+)

CREATE TABLE IF NOT EXISTS admission_circulars (
  id INT AUTO_INCREMENT PRIMARY KEY,
  academic_year VARCHAR(10) NOT NULL UNIQUE,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  allowed_classes JSON NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tracking_id VARCHAR(20) NOT NULL UNIQUE,
  academic_year VARCHAR(10) NOT NULL,
  class_name VARCHAR(30) NOT NULL,
  group_name VARCHAR(20) NOT NULL DEFAULT 'Not Applicable',
  student_name_bn VARCHAR(100) NOT NULL,
  student_name_en VARCHAR(100) NOT NULL,
  dob DATE NOT NULL,
  birth_reg_no VARCHAR(25) NOT NULL,
  gender ENUM('Female', 'Male') NOT NULL DEFAULT 'Female',
  blood_group VARCHAR(10) DEFAULT NULL,
  father_name VARCHAR(100) NOT NULL,
  father_nid VARCHAR(25) DEFAULT NULL,
  mother_name VARCHAR(100) NOT NULL,
  mother_nid VARCHAR(25) DEFAULT NULL,
  phone VARCHAR(15) NOT NULL,
  address TEXT NOT NULL,
  permanent_address TEXT NOT NULL,
  previous_school VARCHAR(150) DEFAULT NULL,
  previous_roll_gpa VARCHAR(50) DEFAULT NULL,
  photo_path VARCHAR(255) NOT NULL,
  birth_cert_path VARCHAR(255) DEFAULT NULL,
  status ENUM('Pending', 'Approved', 'Rejected') NOT NULL DEFAULT 'Pending',
  admin_remarks VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_birth_reg_year (birth_reg_no, academic_year),
  INDEX idx_tracking_id (tracking_id),
  INDEX idx_status_year (status, academic_year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
