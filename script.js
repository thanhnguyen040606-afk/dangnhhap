// Global variables
let isLoginMode = true;
let googleAuth = null;
let facebookAuth = null;

// DOM elements
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const toggleLink = document.getElementById('toggleLink');
const toggleText = document.getElementById('toggleText');
const googleLoginBtn = document.getElementById('googleLogin');
const facebookLoginBtn = document.getElementById('facebookLogin');
const loadingOverlay = document.getElementById('loadingOverlay');
const messageContainer = document.getElementById('messageContainer');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    initializeGoogleAuth();
    initializeFacebookAuth();
});

// Initialize app
function initializeApp() {
    showForm(isLoginMode);
}

// Setup event listeners
function setupEventListeners() {
    // Form toggle
    toggleLink.addEventListener('click', function(e) {
        e.preventDefault();
        toggleForm();
    });

    // Form submissions
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);

    // Social login buttons
    googleLoginBtn.addEventListener('click', handleGoogleLogin);
    facebookLoginBtn.addEventListener('click', handleFacebookLogin);

    // Real-time validation
    setupFormValidation();
}

// Toggle between login and register forms
function toggleForm() {
    isLoginMode = !isLoginMode;
    showForm(isLoginMode);
    clearMessages();
    clearFormErrors();
}

// Show appropriate form
function showForm(login) {
    if (login) {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        toggleText.innerHTML = 'Chưa có tài khoản? <a href="#" id="toggleLink">Đăng ký ngay</a>';
    } else {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        toggleText.innerHTML = 'Đã có tài khoản? <a href="#" id="toggleLink">Đăng nhập ngay</a>';
    }
    
    // Re-attach event listener to new toggle link
    document.getElementById('toggleLink').addEventListener('click', function(e) {
        e.preventDefault();
        toggleForm();
    });
}

// Handle login form submission
async function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(loginForm);
    const email = formData.get('email');
    const password = formData.get('password');
    const rememberMe = document.getElementById('rememberMe').checked;

    // Validation
    if (!validateEmail(email)) {
        showFieldError('loginEmail', 'Email không hợp lệ');
        return;
    }

    if (!validatePassword(password)) {
        showFieldError('loginPassword', 'Mật khẩu phải có ít nhất 6 ký tự');
        return;
    }

    showLoading(true);
    
    try {
        // Simulate API call
        await simulateApiCall();
        
        // Store user data
        const userData = {
            email: email,
            name: email.split('@')[0],
            loginTime: new Date().toISOString(),
            rememberMe: rememberMe
        };
        
        localStorage.setItem('user', JSON.stringify(userData));
        
        showMessage('Đăng nhập thành công!', 'success');
        
        // Redirect to dashboard or home page
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
        
    } catch (error) {
        showMessage('Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.', 'error');
    } finally {
        showLoading(false);
    }
}

// Handle register form submission
async function handleRegister(e) {
    e.preventDefault();
    
    const formData = new FormData(registerForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const agreeTerms = document.getElementById('agreeTerms').checked;

    // Validation
    if (!validateName(name)) {
        showFieldError('registerName', 'Họ tên phải có ít nhất 2 ký tự');
        return;
    }

    if (!validateEmail(email)) {
        showFieldError('registerEmail', 'Email không hợp lệ');
        return;
    }

    if (!validatePassword(password)) {
        showFieldError('registerPassword', 'Mật khẩu phải có ít nhất 6 ký tự');
        return;
    }

    if (password !== confirmPassword) {
        showFieldError('confirmPassword', 'Mật khẩu xác nhận không khớp');
        return;
    }

    if (!agreeTerms) {
        showMessage('Vui lòng đồng ý với điều khoản sử dụng', 'error');
        return;
    }

    showLoading(true);
    
    try {
        // Simulate API call
        await simulateApiCall();
        
        // Store user data
        const userData = {
            name: name,
            email: email,
            registerTime: new Date().toISOString()
        };
        
        localStorage.setItem('user', JSON.stringify(userData));
        
        showMessage('Đăng ký thành công!', 'success');
        
        // Auto switch to login form
        setTimeout(() => {
            toggleForm();
        }, 1500);
        
    } catch (error) {
        showMessage('Đăng ký thất bại. Vui lòng thử lại.', 'error');
    } finally {
        showLoading(false);
    }
}

// Initialize Google Auth
function initializeGoogleAuth() {
    // Google Sign-In configuration
    if (typeof gapi !== 'undefined') {
        gapi.load('auth2', function() {
            gapi.auth2.init({
                client_id: 'YOUR_GOOGLE_CLIENT_ID' // Replace with your Google Client ID
            });
        });
    }
}

// Handle Google login
async function handleGoogleLogin() {
    showLoading(true);
    
    try {
        if (typeof gapi !== 'undefined' && gapi.auth2) {
            const authInstance = gapi.auth2.getAuthInstance();
            const user = await authInstance.signIn();
            const profile = user.getBasicProfile();
            
            const userData = {
                name: profile.getName(),
                email: profile.getEmail(),
                avatar: profile.getImageUrl(),
                provider: 'google',
                loginTime: new Date().toISOString()
            };
            
            localStorage.setItem('user', JSON.stringify(userData));
            showMessage('Đăng nhập Google thành công!', 'success');
            
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            throw new Error('Google Auth not initialized');
        }
    } catch (error) {
        console.error('Google login error:', error);
        showMessage('Đăng nhập Google thất bại. Vui lòng thử lại.', 'error');
    } finally {
        showLoading(false);
    }
}

// Initialize Facebook Auth
function initializeFacebookAuth() {
    // Facebook SDK initialization
    if (typeof FB !== 'undefined') {
        FB.init({
            appId: 'YOUR_FACEBOOK_APP_ID', // Replace with your Facebook App ID
            cookie: true,
            xfbml: true,
            version: 'v18.0'
        });
    }
}

// Handle Facebook login
async function handleFacebookLogin() {
    showLoading(true);
    
    try {
        if (typeof FB !== 'undefined') {
            FB.login(function(response) {
                if (response.authResponse) {
                    FB.api('/me', {fields: 'name,email,picture'}, function(userInfo) {
                        const userData = {
                            name: userInfo.name,
                            email: userInfo.email,
                            avatar: userInfo.picture.data.url,
                            provider: 'facebook',
                            loginTime: new Date().toISOString()
                        };
                        
                        localStorage.setItem('user', JSON.stringify(userData));
                        showMessage('Đăng nhập Facebook thành công!', 'success');
                        
                        setTimeout(() => {
                            window.location.href = 'dashboard.html';
                        }, 1500);
                    });
                } else {
                    throw new Error('Facebook login cancelled');
                }
            }, {scope: 'email'});
        } else {
            throw new Error('Facebook SDK not loaded');
        }
    } catch (error) {
        console.error('Facebook login error:', error);
        showMessage('Đăng nhập Facebook thất bại. Vui lòng thử lại.', 'error');
    } finally {
        showLoading(false);
    }
}

// Setup form validation
function setupFormValidation() {
    // Email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showFieldError(this.id, 'Email không hợp lệ');
            } else {
                clearFieldError(this.id);
            }
        });
    });

    // Password validation
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validatePassword(this.value)) {
                showFieldError(this.id, 'Mật khẩu phải có ít nhất 6 ký tự');
            } else {
                clearFieldError(this.id);
            }
        });
    });

    // Confirm password validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('blur', function() {
            const password = document.getElementById('registerPassword').value;
            if (this.value && this.value !== password) {
                showFieldError(this.id, 'Mật khẩu xác nhận không khớp');
            } else {
                clearFieldError(this.id);
            }
        });
    }
}

// Validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateName(name) {
    return name.trim().length >= 2;
}

// Show field error
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    field.classList.add('error');
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error message
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    field.parentNode.appendChild(errorElement);
}

// Clear field error
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    field.classList.remove('error');
    
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

// Clear all form errors
function clearFormErrors() {
    const errorFields = document.querySelectorAll('.error');
    errorFields.forEach(field => field.classList.remove('error'));
    
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(message => message.remove());
}

// Show loading overlay
function showLoading(show) {
    if (show) {
        loadingOverlay.classList.add('show');
    } else {
        loadingOverlay.classList.remove('show');
    }
}

// Show message
function showMessage(message, type = 'info') {
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;
    messageElement.textContent = message;
    
    messageContainer.appendChild(messageElement);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageElement.parentNode) {
            messageElement.parentNode.removeChild(messageElement);
        }
    }, 5000);
}

// Clear all messages
function clearMessages() {
    messageContainer.innerHTML = '';
}

// Simulate API call
function simulateApiCall() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate 90% success rate
            if (Math.random() > 0.1) {
                resolve();
            } else {
                reject(new Error('API Error'));
            }
        }, 1500);
    });
}

// Check if user is already logged in
function checkAuthStatus() {
    const user = localStorage.getItem('user');
    if (user) {
        const userData = JSON.parse(user);
        showMessage(`Chào mừng trở lại, ${userData.name}!`, 'success');
    }
}

// Initialize auth status check
checkAuthStatus();
