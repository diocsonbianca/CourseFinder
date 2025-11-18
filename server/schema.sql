-- Schema for suggested_courses
-- Creates database and a `courses` table used by the API

CREATE DATABASE IF NOT EXISTS suggested_courses;
USE suggested_courses;

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  shortInfo TEXT,
  details TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional sample rows
INSERT INTO courses (title, shortInfo, details) VALUES
('Intro to JavaScript', 'Basics of JS', 'Learn variables, functions, DOM'),
('React for Beginners', 'React fundamentals', 'Components, hooks, props');

-- Simple users table for admin login (development only - plaintext password)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

