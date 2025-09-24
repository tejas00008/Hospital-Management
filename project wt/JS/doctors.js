// Sample doctor data
const doctors = [
    {
        id: 1,
        name: "Dr. Sarah Johnson",
        specialty: "Cardiology",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        bio: "Board-certified cardiologist with over 15 years of experience in treating heart conditions.",
        email: "sarah.johnson@medicare.com",
        phone: "+1 234 567 8901"
    },
    {
        id: 2,
        name: "Dr. Michael Chen",
        specialty: "Neurology",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        bio: "Expert neurologist specializing in brain and nervous system disorders.",
        email: "michael.chen@medicare.com",
        phone: "+1 234 567 8902"
    },
    {
        id: 3,
        name: "Dr. Emily Rodriguez",
        specialty: "Orthopedics",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        bio: "Specialized in sports medicine and joint replacement surgeries.",
        email: "emily.rodriguez@medicare.com",
        phone: "+1 234 567 8903"
    },
    {
        id: 4,
        name: "Dr. James Wilson",
        specialty: "Pediatrics",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        bio: "Dedicated pediatrician with a focus on child development and preventive care.",
        email: "james.wilson@medicare.com",
        phone: "+1 234 567 8904"
    }
];

// Function to create doctor card
function createDoctorCard(doctor) {
    return `
        <div class="doctor-card">
            <img src="${doctor.image}" alt="${doctor.name}" class="doctor-image">
            <div class="doctor-info">
                <h3>${doctor.name}</h3>
                <p class="doctor-specialty">${doctor.specialty}</p>
                <p class="doctor-bio">${doctor.bio}</p>
                <div class="doctor-contact">
                    <i class="fas fa-envelope"></i>
                    <span>${doctor.email}</span>
                </div>
                <div class="doctor-contact">
                    <i class="fas fa-phone"></i>
                    <span>${doctor.phone}</span>
                </div>
                <a href="appointment.html?doctor=${doctor.id}" class="book-appointment">Book Appointment</a>
            </div>
        </div>
    `;
}

// Function to filter doctors
function filterDoctors() {
    const searchTerm = document.getElementById('doctorSearch').value.toLowerCase();
    const departmentFilter = document.getElementById('departmentFilter').value.toLowerCase();
    
    const filteredDoctors = doctors.filter(doctor => {
        const matchesSearch = doctor.name.toLowerCase().includes(searchTerm) ||
                            doctor.specialty.toLowerCase().includes(searchTerm);
        const matchesDepartment = !departmentFilter || doctor.specialty.toLowerCase() === departmentFilter;
        
        return matchesSearch && matchesDepartment;
    });
    
    displayDoctors(filteredDoctors);
}

// Function to display doctors
function displayDoctors(doctorsToDisplay) {
    const container = document.getElementById('doctorsContainer');
    container.innerHTML = doctorsToDisplay.map(createDoctorCard).join('');
}

// Event listeners
document.getElementById('doctorSearch').addEventListener('input', filterDoctors);
document.getElementById('departmentFilter').addEventListener('change', filterDoctors);

// Initial display
displayDoctors(doctors);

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
    }
}); 