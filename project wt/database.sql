-- Create database
CREATE DATABASE IF NOT EXISTS medicare_hospital;
USE medicare_hospital;

-- Departments table
CREATE TABLE departments (
    department_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    image_url VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Services table (for department services)
CREATE TABLE services (
    service_id INT PRIMARY KEY AUTO_INCREMENT,
    department_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE CASCADE
);

-- Doctors table
CREATE TABLE doctors (
    doctor_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    specialty VARCHAR(100) NOT NULL,
    image_url VARCHAR(255),
    bio TEXT,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    department_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE CASCADE
);

-- Patients table
CREATE TABLE patients (
    patient_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender ENUM('male', 'female', 'other') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- User authentication table
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    patient_id INT,
    role ENUM('patient', 'admin') DEFAULT 'patient',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE
);

-- Appointments table
CREATE TABLE appointments (
    appointment_id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    department_id INT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    symptoms TEXT,
    status ENUM('scheduled', 'completed', 'cancelled') DEFAULT 'scheduled',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE CASCADE,
    FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE CASCADE
);

-- Insert sample departments
INSERT INTO departments (name, image_url, description) VALUES
('Cardiology', 'https://images.unsplash.com/photo-1576091160550-2173dba999ef', 'Specialized care for heart conditions and cardiovascular diseases.'),
('Neurology', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118', 'Expert care for brain and nervous system disorders.'),
('Orthopedics', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d', 'Comprehensive care for bone and joint conditions.'),
('Pediatrics', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118', 'Specialized care for children''s health and development.');

-- Insert sample services for departments
INSERT INTO services (department_id, name) VALUES
(1, 'Heart Disease Diagnosis'),
(1, 'Cardiac Surgery'),
(1, 'Angioplasty'),
(1, 'Pacemaker Implantation'),
(1, 'Cardiac Rehabilitation'),
(2, 'Stroke Treatment'),
(2, 'Epilepsy Management'),
(2, 'Multiple Sclerosis Care'),
(2, 'Parkinson''s Disease Treatment'),
(2, 'Neurological Rehabilitation'),
(3, 'Joint Replacement Surgery'),
(3, 'Sports Medicine'),
(3, 'Spinal Surgery'),
(3, 'Fracture Treatment'),
(3, 'Physical Therapy'),
(4, 'Well-Child Checkups'),
(4, 'Vaccinations'),
(4, 'Childhood Illness Treatment'),
(4, 'Developmental Screening'),
(4, 'Pediatric Emergency Care');

-- Insert sample doctors
INSERT INTO doctors (name, specialty, image_url, bio, email, phone, department_id) VALUES
('Dr. Sarah Johnson', 'Cardiology', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2', 'Board-certified cardiologist with over 15 years of experience in treating heart conditions.', 'sarah.johnson@medicare.com', '+1 234 567 8901', 1),
('Dr. Michael Chen', 'Neurology', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d', 'Expert neurologist specializing in brain and nervous system disorders.', 'michael.chen@medicare.com', '+1 234 567 8902', 2),
('Dr. Emily Rodriguez', 'Orthopedics', 'https://images.unsplash.com/photo-1594824476967-48c8b964273f', 'Specialized in sports medicine and joint replacement surgeries.', 'emily.rodriguez@medicare.com', '+1 234 567 8903', 3),
('Dr. James Wilson', 'Pediatrics', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d', 'Dedicated pediatrician with a focus on child development and preventive care.', 'james.wilson@medicare.com', '+1 234 567 8904', 4); 