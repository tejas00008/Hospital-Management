// Function to format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Function to format time
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
}

// Function to get status badge class
function getStatusBadgeClass(status) {
    switch (status.toLowerCase()) {
        case 'scheduled':
            return 'status-scheduled';
        case 'completed':
            return 'status-completed';
        case 'cancelled':
            return 'status-cancelled';
        default:
            return '';
    }
}

// Function to create appointment row
function createAppointmentRow(appointment) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${formatDate(appointment.appointment_date)}</td>
        <td>${formatTime(appointment.appointment_time)}</td>
        <td>${appointment.doctor_name}</td>
        <td>${appointment.department_name}</td>
        <td>
            <span class="status-badge ${getStatusBadgeClass(appointment.status)}">
                ${appointment.status}
            </span>
        </td>
        <td>
            <div class="action-buttons">
                ${appointment.status.toLowerCase() === 'scheduled' ? `
                    <button class="btn-cancel" onclick="cancelAppointment(${appointment.appointment_id})">
                        Cancel
                    </button>
                    <button class="btn-reschedule" onclick="rescheduleAppointment(${appointment.appointment_id})">
                        Reschedule
                    </button>
                ` : ''}
            </div>
        </td>
    `;
    return row;
}

// Function to display appointments
function displayAppointments(appointments) {
    const tableBody = document.getElementById('appointmentsTableBody');
    tableBody.innerHTML = '';

    if (appointments.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6">
                    <div class="no-appointments">
                        <i class="fas fa-calendar-times"></i>
                        <p>No appointments found</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    appointments.forEach(appointment => {
        tableBody.appendChild(createAppointmentRow(appointment));
    });
}

// Function to cancel appointment
function cancelAppointment(appointmentId) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        // Here you would typically make an API call to your backend
        // For demonstration, we'll just update the local storage
        const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        const updatedAppointments = appointments.map(appointment => {
            if (appointment.appointment_id === appointmentId) {
                return { ...appointment, status: 'cancelled' };
            }
            return appointment;
        });
        localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
        loadAppointments();
    }
}

// Function to reschedule appointment
function rescheduleAppointment(appointmentId) {
    // Redirect to appointment page with the appointment ID
    window.location.href = `appointment.html?reschedule=${appointmentId}`;
}

// Function to load appointments
function loadAppointments() {
    // Check if user is logged in
    const userEmail = localStorage.getItem('userEmail');
    if (!userEmail) {
        window.location.href = 'login.html';
        return;
    }

    // Here you would typically make an API call to your backend
    // For demonstration, we'll use local storage
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const userAppointments = appointments.filter(appointment => 
        appointment.patient_email === userEmail
    );
    displayAppointments(userAppointments);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadAppointments();
}); 