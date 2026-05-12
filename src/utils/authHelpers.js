/**
 * Get dashboard route based on user role
 * @param {string} role - User role (admin, tutor, parent)
 * @returns {string} - Dashboard route path
 */
export const getDashboardRoute = (role) => {
  const dashboardMap = {
    admin: '/admin',
    tutor: '/tutor',
    parent: '/parent',
  };

  return dashboardMap[role] || '/parent';
};

/**
 * Format authentication data for storage
 * @param {object} userData - User data from API
 * @param {object} tokens - Access and refresh tokens
 * @returns {object} - Formatted authentication data
 */
export const formatAuthData = (userData, tokens) => {
  return {
    user: {
      id: userData.id,
      name: userData.name,
      role: userData.role,
      email: userData.email || '',
      phone: userData.phone || '',
    },
    tokens: {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    },
  };
};

/**
 * Create resend OTP countdown state
 * @param {number} initialSeconds - Initial countdown seconds (default: 30)
 * @returns {object} - Countdown state object
 */
export const createResendCountdown = (initialSeconds = 30) => {
  return {
    canResend: false,
    secondsLeft: initialSeconds,
    initialSeconds,
  };
};

export default {
  getDashboardRoute,
  formatAuthData,
  createResendCountdown,
};
