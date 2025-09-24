// Function to update auth buttons based on login state
function updateAuthButtons() {
    const authButtons = document.querySelector('.auth-buttons');
    const userEmail = localStorage.getItem('userEmail');
    
    if (userEmail) {
        // User is logged in
        authButtons.innerHTML = `
            <a href="HTML/view-appointments.html" class="btn btn-info"><i class="fas fa-calendar-check"></i> View Appointments</a>
            <span class="user-email">${userEmail}</span>
            <a href="#" class="btn" id="logoutBtn">Logout</a>
        `;
        
        // Add logout event listener
        document.getElementById('logoutBtn').addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('userEmail');
            window.location.reload();
        });
    } else {
        // User is not logged in
        authButtons.innerHTML = `
            <a href="HTML/view-appointments.html" class="btn btn-info"><i class="fas fa-calendar-check"></i> View Appointments</a>
            <a href="HTML/login.html" class="btn">Login</a>
            <a href="HTML/register.html" class="btn btn-primary">Register</a>
        `;
    }
}

// Initialize auth state when the page loads
document.addEventListener('DOMContentLoaded', function() {
    updateAuthButtons();
}); 