import axios from 'axios';
import { SafeStorage } from '../context/AuthContext';
import { API_BASE_URL } from '../config/apiConfig';

// Use platform-specific API configuration

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to include access token in requests
apiClient.interceptors.request.use(
  async (config) => {
    const token = await getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 responses and refresh token
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        await refreshAccessToken();
        const token = await getAccessToken();
        originalRequest.headers.Authorization = `Bearer ${token}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Refresh failed, logout user
        await logout();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

/**
 * Request OTP for phone number
 * @param {string} phone - Phone number with country code (e.g., "919876543210")
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const requestOTP = async (phone) => {
  try {
    const response = await apiClient.post('/api/v1/auth/request-otp', {
      phone,
    });
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || 'Failed to request OTP';
    throw new Error(message);
  }
};

/**
 * Verify OTP and login
 * @param {string} phone - Phone number with country code (e.g., "919876543210")
 * @param {string} otp - 6-digit OTP
 * @returns {Promise<{success: boolean, message: string, data: {accessToken, refreshToken, user}}>}
 */
export const verifyOTP = async (phone, otp) => {
  try {
    const response = await apiClient.post('/api/v1/auth/verify-otp', {
      phone,
      otp,
    });

    if (response.data.success && response.data.data) {
      // Store tokens and user data
      const { accessToken, refreshToken, user } = response.data.data;
      await storeAuthTokens(accessToken, refreshToken);
      await storeUserData(user);
    }

    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || 'Failed to verify OTP';
    throw new Error(message);
  }
};

/**
 * Refresh access token using refresh token
 * @returns {Promise<{accessToken: string, refreshToken: string}>}
 */
export const refreshAccessToken = async () => {
  try {
    const refreshToken = await SafeStorage.getItemAsync('refreshToken');

    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await axios.post(`${API_BASE_URL}/api/v1/auth/refresh-token`, {
      refreshToken,
    });

    if (response.data.success && response.data.data) {
      const { accessToken, refreshToken: newRefreshToken } = response.data.data;
      await storeAuthTokens(accessToken, newRefreshToken);
      return { accessToken, refreshToken: newRefreshToken };
    }

    throw new Error('Failed to refresh token');
  } catch (error) {
    const message = error.response?.data?.message || error.message || 'Failed to refresh token';
    throw new Error(message);
  }
};

/**
 * Get current access token
 * @returns {Promise<string | null>}
 */
export const getAccessToken = async () => {
  try {
    return await SafeStorage.getItemAsync('accessToken');
  } catch (error) {
    console.error('Failed to get access token:', error);
    return null;
  }
};

/**
 * Get current user data
 * @returns {Promise<{id: string, name: string, role: string} | null>}
 */
export const getCurrentUser = async () => {
  try {
    const userData = await SafeStorage.getItemAsync('userData');
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Failed to get current user:', error);
    return null;
  }
};

/**
 * Store authentication tokens
 * @param {string} accessToken
 * @param {string} refreshToken
 */
export const storeAuthTokens = async (accessToken, refreshToken) => {
  try {
    await SafeStorage.setItemAsync('accessToken', accessToken);
    await SafeStorage.setItemAsync('refreshToken', refreshToken);
  } catch (error) {
    console.error('Failed to store auth tokens:', error);
    throw error;
  }
};

/**
 * Store user data
 * @param {object} user - User object from API response
 */
export const storeUserData = async (user) => {
  try {
    await SafeStorage.setItemAsync('userData', JSON.stringify(user));
  } catch (error) {
    console.error('Failed to store user data:', error);
    throw error;
  }
};

/**
 * Store phone number for future reference
 * @param {string} phone
 */
export const storePhoneNumber = async (phone) => {
  try {
    await SafeStorage.setItemAsync('savedPhone', phone);
  } catch (error) {
    console.error('Failed to store phone number:', error);
  }
};

/**
 * Get previously saved phone number
 * @returns {Promise<string | null>}
 */
export const getSavedPhoneNumber = async () => {
  try {
    return await SafeStorage.getItemAsync('savedPhone');
  } catch (error) {
    console.error('Failed to get saved phone number:', error);
    return null;
  }
};

/**
 * Logout and clear all stored data
 * @returns {Promise<void>}
 */
export const logout = async () => {
  try {
    await SafeStorage.deleteItemAsync('accessToken');
    await SafeStorage.deleteItemAsync('refreshToken');
    await SafeStorage.deleteItemAsync('userData');
    // Optionally keep saved phone number for convenience
    // await SafeStorage.deleteItemAsync('savedPhone');
  } catch (error) {
    console.error('Failed to logout:', error);
    throw error;
  }
};

export default {
  requestOTP,
  verifyOTP,
  refreshAccessToken,
  getAccessToken,
  getCurrentUser,
  storeAuthTokens,
  storeUserData,
  storePhoneNumber,
  getSavedPhoneNumber,
  logout,
};
