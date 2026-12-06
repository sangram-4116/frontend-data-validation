// Regex Patterns
const REGEX_PATTERNS = {
    name: /^[a-zA-Z\s]{3,40}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^[0-9]{10}$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
};

// DOM Elements
const form = document.getElementById('registrationForm');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const roleSelect = document.getElementById('role');
const successBanner = document.getElementById('formSuccess');

// Dynamic DOM Error Helpers
function setFieldError(inputElement, errorElementId, message) {
    const errorElement = document.getElementById(errorElementId);
    inputElement.classList.remove('valid');
    inputElement.classList.add('invalid');
    inputElement.setAttribute('aria-invalid', 'true');
    errorElement.textContent = message;
}

function clearFieldError(inputElement, errorElementId) {
    const errorElement = document.getElementById(errorElementId);
    inputElement.classList.remove('invalid');
    inputElement.classList.add('valid');
    inputElement.setAttribute('aria-invalid', 'false');
    errorElement.textContent = '';
}

// Regex Validation Functions
function validateName() {
    const value = fullNameInput.value.trim();
    if (!value) {
        setFieldError(fullNameInput, 'fullNameError', 'Full name is required.');
        return false;
    }
    if (!REGEX_PATTERNS.name.test(value)) {
        setFieldError(fullNameInput, 'fullNameError', 'Name must be 3-40 letters and spaces only.');
        return false;
    }
    clearFieldError(fullNameInput, 'fullNameError');
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
        setFieldError(emailInput, 'emailError', 'Email address is required.');
        return false;
    }
    if (!REGEX_PATTERNS.email.test(value)) {
        setFieldError(emailInput, 'emailError', 'Please enter a valid email (e.g. user@example.com).');
        return false;
    }
    clearFieldError(emailInput, 'emailError');
    return true;
}

function validatePhone() {
    const value = phoneInput.value.trim();
    if (!value) {
        setFieldError(phoneInput, 'phoneError', 'Phone number is required.');
        return false;
    }
    if (!REGEX_PATTERNS.phone.test(value)) {
        setFieldError(phoneInput, 'phoneError', 'Phone number must be exactly 10 digits.');
        return false;
    }
    clearFieldError(phoneInput, 'phoneError');
    return true;
}

function validatePassword() {
    const value = passwordInput.value;
    if (!value) {
        setFieldError(passwordInput, 'passwordError', 'Password is required.');
        return false;
    }
    if (!REGEX_PATTERNS.password.test(value)) {
        setFieldError(
            passwordInput,
            'passwordError',
            'Must be 8+ chars with uppercase, lowercase, number, and special character (@$!%*?&).'
        );
        return false;
    }
    clearFieldError(passwordInput, 'passwordError');
    return true;
}

function validateRole() {
    if (!roleSelect.value) {
        setFieldError(roleSelect, 'roleError', 'Please select a role from the list.');
        return false;
    }
    clearFieldError(roleSelect, 'roleError');
    return true;
}

// Real-Time Validation Listeners
fullNameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
phoneInput.addEventListener('input', validatePhone);
passwordInput.addEventListener('input', validatePassword);
roleSelect.addEventListener('change', validateRole);

// Form-Level Submit Validation
form.addEventListener('submit', (event) => {
    event.preventDefault();
    successBanner.classList.remove('visible');

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isPasswordValid = validatePassword();
    const isRoleValid = validateRole();

    if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid && isRoleValid) {
        successBanner.textContent = 'Form validated and submitted successfully!';
        successBanner.classList.add('visible');
        form.reset();

        // Reset visual validation borders after successful submission
        [fullNameInput, emailInput, phoneInput, passwordInput, roleSelect].forEach((field) => {
            field.classList.remove('valid', 'invalid');
            field.removeAttribute('aria-invalid');
        });
    }
});
