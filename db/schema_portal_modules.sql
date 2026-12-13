-- Production MySQL 8.0+ Schema for Results, Notices/Routines/Syllabus, and Site Settings
-- Talimul Quran Girls' Dakhil Madrasah

CREATE TABLE IF NOT EXISTS results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  academic_year VARCHAR(10) NOT NULL,
  exam_name VARCHAR(50) NOT NULL,
  class_name VARCHAR(30) NOT NULL,
  roll_no INT NOT NULL,
  student_name VARCHAR(100) NOT NULL,
  marks_json JSON NOT NULL,
  total_marks INT NOT NULL,
  gpa DECIMAL(3,2) NOT NULL DEFAULT 0.00,
  status ENUM('Passed', 'Failed') NOT NULL DEFAULT 'Failed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_result_exam_roll (academic_year, exam_name, class_name, roll_no),
  INDEX idx_result_lookup (academic_year, class_name, exam_name, roll_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS result_sheets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  academic_year VARCHAR(10) NOT NULL,
  exam_name VARCHAR(50) NOT NULL,
  class_name VARCHAR(30) NOT NULL,
  title VARCHAR(255) NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  published_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS notices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category ENUM('Notice', 'Class_Routine', 'Exam_Routine', 'Syllabus') NOT NULL DEFAULT 'Notice',
  class_name VARCHAR(30) NULL,
  description TEXT NULL,
  file_path VARCHAR(255) NULL,
  is_breaking BOOLEAN NOT NULL DEFAULT 0,
  published_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_notice_category_date (category, published_date),
  INDEX idx_notice_breaking (is_breaking, published_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS settings (
  id INT PRIMARY KEY DEFAULT 1,
  madrasah_name_bn VARCHAR(200) NOT NULL,
  madrasah_name_en VARCHAR(200) NOT NULL,
  logo_url VARCHAR(255) NULL,
  phone VARCHAR(50) NOT NULL,
  email VARCHAR(120) NOT NULL,
  address_bn VARCHAR(255) NOT NULL,
  address_en VARCHAR(255) NOT NULL,
  chairman_name_bn VARCHAR(120) NOT NULL,
  chairman_name_en VARCHAR(120) NOT NULL,
  chairman_image VARCHAR(255) NULL,
  chairman_message_bn TEXT NOT NULL,
  chairman_message_en TEXT NOT NULL,
  super_name_bn VARCHAR(120) NOT NULL,
  super_name_en VARCHAR(120) NOT NULL,
  super_image VARCHAR(255) NULL,
  super_message_bn TEXT NOT NULL,
  super_message_en TEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
