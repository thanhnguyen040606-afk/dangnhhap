// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
    loadUserData();
});

// Initialize dashboard
function initializeDashboard() {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
        // Redirect to login if not authenticated
        window.location.href = 'index.html';
        return;
    }
}

// Setup event listeners
function setupEventListeners() {
    const logoutBtn = document.getElementById('logoutBtn');
    const refreshBtn = document.getElementById('refreshBtn');
    const settingsBtn = document.getElementById('settingsBtn');
    const profileBtn = document.getElementById('profileBtn');

    logoutBtn.addEventListener('click', handleLogout);
    refreshBtn.addEventListener('click', handleRefresh);
    settingsBtn.addEventListener('click', handleSettings);
    profileBtn.addEventListener('click', handleProfile);
}

// Load user data and display
function loadUserData() {
    const user = localStorage.getItem('user');
    if (user) {
        const userData = JSON.parse(user);
        
        // Update user info display
        document.getElementById('userName').textContent = userData.name || 'Người dùng';
        document.getElementById('userEmail').textContent = userData.email || 'user@example.com';
        
        // Update avatar if available
        const userAvatar = document.getElementById('userAvatar');
        if (userData.avatar) {
            userAvatar.innerHTML = `<img src="${userData.avatar}" alt="Avatar" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
        }
        
        // Update login time
        if (userData.loginTime) {
            const loginTime = new Date(userData.loginTime);
            document.getElementById('loginTime').textContent = loginTime.toLocaleTimeString('vi-VN');
        }
        
        // Show welcome message
        showWelcomeMessage(userData);
    }
}

// Show welcome message
function showWelcomeMessage(userData) {
    const provider = userData.provider || 'email';
    let message = `Chào mừng trở lại, ${userData.name}!`;
    
    if (provider === 'google') {
        message += ' (Đăng nhập bằng Google)';
    } else if (provider === 'facebook') {
        message += ' (Đăng nhập bằng Facebook)';
    }
    
    // You can show this message in a toast or notification
    console.log(message);
}

// Handle logout
function handleLogout() {
    // Clear user data
    localStorage.removeItem('user');
    
    // Show logout message
    showMessage('Đã đăng xuất thành công!', 'success');
    
    // Redirect to login page
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Handle refresh
function handleRefresh() {
    showMessage('Đang làm mới...', 'info');
    
    // Simulate refresh
    setTimeout(() => {
        loadUserData();
        showMessage('Đã làm mới thành công!', 'success');
    }, 1000);
}

// Handle settings
function handleSettings() {
    showMessage('Tính năng cài đặt đang được phát triển!', 'info');
}

// Handle profile
function handleProfile() {
    showMessage('Tính năng hồ sơ đang được phát triển!', 'info');
}

// Show message (reuse from main script)
function showMessage(message, type = 'info') {
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;
    messageElement.textContent = message;
    messageElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 20px;
        border-radius: 12px;
        margin-bottom: 10px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        animation: slideIn 0.3s ease;
        z-index: 1000;
    `;
    
    if (type === 'success') {
        messageElement.style.background = '#48bb78';
        messageElement.style.color = 'white';
    } else if (type === 'error') {
        messageElement.style.background = '#e53e3e';
        messageElement.style.color = 'white';
    } else {
        messageElement.style.background = '#4299e1';
        messageElement.style.color = 'white';
    }
    
    document.body.appendChild(messageElement);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (messageElement.parentNode) {
            messageElement.parentNode.removeChild(messageElement);
        }
    }, 3000);
}

// Add CSS animation for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
