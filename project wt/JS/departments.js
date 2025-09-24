// Sample department data
const departments = [
    {
        id: 1,
        name: "Cardiology",
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Specialized care for heart conditions and cardiovascular diseases.",
        services: [
            "Heart Disease Diagnosis",
            "Cardiac Surgery",
            "Angioplasty",
            "Pacemaker Implantation",
            "Cardiac Rehabilitation"
        ]
    },
    {
        id: 2,
        name: "Neurology",
        image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Expert care for brain and nervous system disorders.",
        services: [
            "Stroke Treatment",
            "Epilepsy Management",
            "Multiple Sclerosis Care",
            "Parkinson's Disease Treatment",
            "Neurological Rehabilitation"
        ]
    },
    {
        id: 3,
        name: "Orthopedics",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Comprehensive care for bone and joint conditions.",
        services: [
            "Joint Replacement Surgery",
            "Sports Medicine",
            "Spinal Surgery",
            "Fracture Treatment",
            "Physical Therapy"
        ]
    },
    {
        id: 4,
        name: "Pediatrics",
        image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Specialized care for children's health and development.",
        services: [
            "Well-Child Checkups",
            "Vaccinations",
            "Childhood Illness Treatment",
            "Developmental Screening",
            "Pediatric Emergency Care"
        ]
    }
];

// Function to create department card
function createDepartmentCard(department) {
    const servicesList = department.services.map(service => 
        `<li>${service}</li>`
    ).join('');

    return `
        <div class="department-card">
            <img src="${department.image}" alt="${department.name}" class="department-image">
            <div class="department-info">
                <h3>${department.name}</h3>
                <p class="department-description">${department.description}</p>
                <div class="department-services">
                    <h4>Services</h4>
                    <ul class="service-list">
                        ${servicesList}
                    </ul>
                </div>
                <a href="doctors.html?department=${department.name.toLowerCase()}" class="view-doctors">View Doctors</a>
            </div>
        </div>
    `;
}

// Function to display departments
function displayDepartments() {
    const container = document.getElementById('departmentsContainer');
    container.innerHTML = departments.map(createDepartmentCard).join('');
}

// Initial display
displayDepartments();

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