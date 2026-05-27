CREATE DATABASE attendance_db;

USE attendance_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  photo LONGTEXT,
  checkin VARCHAR(100),
  checkout VARCHAR(100),
  voice LONGTEXT
);