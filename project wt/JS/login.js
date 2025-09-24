document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Basic email validation
    if (!isValidEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }
    
    // Basic password validation
    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }
    
    // Here you would typically make an API call to your backend
    // For demonstration, we'll just log the values
    console.log('Login attempt:', {
        email,
        password,
        remember
    });
    
    // Simulate successful login
    showSuccess('Login successful!');
    
    // Store login state if remember me is checked
    if (remember) {
        localStorage.setItem('userEmail', email);
    }
    
    // Redirect to dashboard or home page after successful login
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 1500);
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(message) {
    // Remove any existing messages
    removeExistingMessages();
    
    // Create error message element
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    
    // Insert error message before the form
    const form = document.querySelector('form');
    form.parentNode.insertBefore(errorElement, form);
}

function showSuccess(message) {
    // Remove any existing messages
    removeExistingMessages();
    
    // Create success message element
    const successElement = document.createElement('div');
    successElement.className = 'success-message';
    successElement.textContent = message;
    
    // Insert success message before the form
    const form = document.querySelector('form');
    form.parentNode.insertBefore(successElement, form);
}

function removeExistingMessages() {
    const existingError = document.querySelector('.error-message');
    const existingSuccess = document.querySelector('.success-message');
    
    if (existingError) {
        existingError.remove();
    }
    if (existingSuccess) {
        existingSuccess.remove();
    }
}

// Check if user was previously logged in
window.addEventListener('load', function() {
    const savedEmail = localStorage.getItem('userEmail');
    if (savedEmail) {
        document.getElementById('email').value = savedEmail;
        document.getElementById('remember').checked = true;
    }
}); 