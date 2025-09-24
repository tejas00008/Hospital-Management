// Doctor data (same as in doctors.js)
const doctors = [
    {
        id: 1,
        name: "Dr. Sarah Johnson",
        specialty: "Cardiology",
        email: "sarah.johnson@medicare.com",
        phone: "+1 234 567 8901"
    },
    {
        id: 2,
        name: "Dr. Michael Chen",
        specialty: "Neurology",
        email: "michael.chen@medicare.com",
        phone: "+1 234 567 8902"
    },
    {
        id: 3,
        name: "Dr. Emily Rodriguez",
        specialty: "Orthopedics",
        email: "emily.rodriguez@medicare.com",
        phone: "+1 234 567 8903"
    },
    {
        id: 4,
        name: "Dr. James Wilson",
        specialty: "Pediatrics",
        email: "james.wilson@medicare.com",
        phone: "+1 234 567 8904"
    }
];

// Function to populate doctors based on department
function populateDoctors(department) {
    const doctorSelect = document.getElementById('doctor');
    doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
    
    const filteredDoctors = doctors.filter(doctor => 
        doctor.specialty.toLowerCase() === department.toLowerCase()
    );
    
    filteredDoctors.forEach(doctor => {
        const option = document.createElement('option');
        option.value = doctor.id;
        option.textContent = doctor.name;
        doctorSelect.appendChild(option);
    });
}

// Function to show success message
function showSuccess(message) {
    const existingMessage = document.querySelector('.success-message, .error-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const successElement = document.createElement('div');
    successElement.className = 'success-message';
    successElement.textContent = message;
    
    const form = document.querySelector('form');
    form.insertBefore(successElement, form.firstChild);
}

// Function to show error message
function showError(message) {
    const existingMessage = document.querySelector('.success-message, .error-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    
    const form = document.querySelector('form');
    form.insertBefore(errorElement, form.firstChild);
}

// Event Listeners
document.getElementById('department').addEventListener('change', function() {
    populateDoctors(this.value);
});

document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = {
        patientName: document.getElementById('patientName').value,
        patientEmail: document.getElementById('patientEmail').value,
        patientPhone: document.getElementById('patientPhone').value,
        department: document.getElementById('department').value,
        doctor: document.getElementById('doctor').value,
        appointmentDate: document.getElementById('appointmentDate').value,
        appointmentTime: document.getElementById('appointmentTime').value,
        symptoms: document.getElementById('symptoms').value
    };
    
    // Validate form
    if (!formData.patientName || !formData.patientEmail || !formData.patientPhone || 
        !formData.department || !formData.doctor || !formData.appointmentDate || 
        !formData.appointmentTime || !formData.symptoms) {
        showError('Please fill in all fields');
        return;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.patientEmail)) {
        showError('Please enter a valid email address');
        return;
    }
    
    // Validate phone number
    const phoneRegex = /^\+?[\d\s-]{10,}$/;
    if (!phoneRegex.test(formData.patientPhone)) {
        showError('Please enter a valid phone number');
        return;
    }
    
    // Validate date (must be today or future)
    const selectedDate = new Date(formData.appointmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showError('Appointment date must be today or a future date');
        return;
    }
    
    // Here you would typically make an API call to your backend
    // For demonstration, we'll just log the values
    console.log('Appointment booking attempt:', formData);
    
    // Simulate successful booking
    showSuccess('Appointment booked successfully!');
    
    // Clear form
    this.reset();
    
    // Redirect to home page after 2 seconds
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 2000);
});

// Check if user is logged in
window.addEventListener('load', function() {
    const isLoggedIn = localStorage.getItem('userEmail');
    const authButtons = document.querySelector('.auth-buttons');
    
    if (isLoggedIn) {
        authButtons.innerHTML = `
            <span class="user-email">${isLoggedIn}</span>
            <a href="#" class="btn" id="logoutBtn">Logout</a>
        `;
        
        document.getElementById('logoutBtn').addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('userEmail');
            window.location.reload();
        });
        
        // Pre-fill email if user is logged in
        document.getElementById('patientEmail').value = isLoggedIn;
    }
    
    // Check if doctor is pre-selected from doctors page
    const urlParams = new URLSearchParams(window.location.search);
    const doctorId = urlParams.get('doctor');
    
    if (doctorId) {
        const doctor = doctors.find(d => d.id === parseInt(doctorId));
        if (doctor) {
            document.getElementById('department').value = doctor.specialty.toLowerCase();
            populateDoctors(doctor.specialty.toLowerCase());
            document.getElementById('doctor').value = doctor.id;
        }
    }
}); 