CREATE DATABASE IF NOT EXISTS iset_db;
USE iset_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('educator', 'admin') DEFAULT 'educator',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(50) NOT NULL,
    year INT NOT NULL,
    classification ENUM('Committed', 'Neutral', 'Inactive') DEFAULT 'Neutral',
    mentor_name VARCHAR(100),
    warden_name VARCHAR(100),
    residence_type ENUM('Hosteller', 'Day Scholar'),
    attendance_percentage DECIMAL(5,2),
    present_days INT,
    leave_count INT,
    sgpa JSON,
    cgpa DECIMAL(4,2),
    github_url VARCHAR(255),
    leetcode_url VARCHAR(255),
    codeforces_url VARCHAR(255),
    hackerrank_url VARCHAR(255),
    linkedin_url VARCHAR(255),
    skillsets TEXT,
    skills_to_learn TEXT,
    reward_points INT DEFAULT 0,
    activity_points INT DEFAULT 0,
    engagement_level INT DEFAULT 0
);
