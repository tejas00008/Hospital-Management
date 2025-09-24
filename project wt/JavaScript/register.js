document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.style.display = 'none';
    registerForm.parentNode.insertBefore(successMessage, registerForm);

    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.style.display = 'none';
    registerForm.parentNode.insertBefore(errorMessage, registerForm);

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Hide any existing messages
        successMessage.style.display = 'none';
        errorMessage.style.display = 'none';

        // Get form data
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            password: document.getElementById('password').value,
            confirmPassword: document.getElementById('confirmPassword').value,
            dob: document.getElementById('dob').value,
            gender: document.getElementById('gender').value,
            terms: document.getElementById('terms').checked
        };

        // Validation
        if (!formData.terms) {
            errorMessage.textContent = 'Please agree to the Terms and Conditions';
            errorMessage.style.display = 'block';
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            errorMessage.textContent = 'Passwords do not match';
            errorMessage.style.display = 'block';
            return;
        }

        if (formData.password.length < 8) {
            errorMessage.textContent = 'Password must be at least 8 characters long';
            errorMessage.style.display = 'block';
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            errorMessage.textContent = 'Please enter a valid email address';
            errorMessage.style.display = 'block';
            return;
        }

        // Phone validation
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
            errorMessage.textContent = 'Please enter a valid 10-digit phone number';
            errorMessage.style.display = 'block';
            return;
        }

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Clear form
            registerForm.reset();
            
            // Show success message
            successMessage.textContent = 'Registration successful! You can now login.';
            successMessage.style.display = 'block';

            // Redirect to login page after 2 seconds
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        }, 1000);
    });
}); 