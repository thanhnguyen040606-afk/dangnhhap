// Configuration file for OAuth providers
// Replace these with your actual credentials

const CONFIG = {
    // Google OAuth Configuration
    GOOGLE: {
        CLIENT_ID: 'YOUR_GOOGLE_CLIENT_ID', // Replace with your Google Client ID
        SCOPE: 'email profile',
        DISCOVERY_DOCS: ['https://www.googleapis.com/discovery/v1/apis/people/v1/rest']
    },
    
    // Facebook OAuth Configuration
    FACEBOOK: {
        APP_ID: 'YOUR_FACEBOOK_APP_ID', // Replace with your Facebook App ID
        VERSION: 'v18.0',
        SCOPE: 'email,public_profile'
    },
    
    // API Configuration
    API: {
        BASE_URL: 'https://your-api-domain.com/api', // Replace with your API base URL
        ENDPOINTS: {
            LOGIN: '/auth/login',
            REGISTER: '/auth/register',
            GOOGLE_LOGIN: '/auth/google',
            FACEBOOK_LOGIN: '/auth/facebook',
            REFRESH_TOKEN: '/auth/refresh',
            LOGOUT: '/auth/logout'
        }
    },
    
    // App Configuration
    APP: {
        NAME: 'My App',
        VERSION: '1.0.0',
        REDIRECT_URL: window.location.origin + '/dashboard.html'
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}
