/**
 * Normalize phone number - prepend 91 (India country code) if 10 digits
 * @param {string} phone - Raw phone input
 * @returns {string} - Normalized phone number
 */
export const normalizePhoneNumber = (phone) => {
  // Remove all non-numeric characters
  const cleanPhone = phone.replace(/\D/g, '');

  // If 10 digits, prepend 91 (India country code)
  if (cleanPhone.length === 10) {
    return `91${cleanPhone}`;
  }

  // If already 12 digits with 91, return as is
  if (cleanPhone.length === 12 && cleanPhone.startsWith('91')) {
    return cleanPhone;
  }

  // Return the cleaned version if it has country code (e.g., 919876543210)
  return cleanPhone;
};

/**
 * Validate phone number
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid
 */
export const isValidPhoneNumber = (phone) => {
  const cleanPhone = phone.replace(/\D/g, '');

  // Valid if 10 digits (will be normalized to 12) or 12 digits starting with 91
  if (cleanPhone.length === 10) {
    return true;
  }

  if (cleanPhone.length === 12 && cleanPhone.startsWith('91')) {
    return true;
  }

  return false;
};

/**
 * Format phone number for display
 * @param {string} phone - Phone number
 * @returns {string} - Formatted phone number
 */
export const formatPhoneNumberForDisplay = (phone) => {
  const cleanPhone = phone.replace(/\D/g, '');

  // Format: +91 98765 43210
  if (cleanPhone.startsWith('91') && cleanPhone.length === 12) {
    const lastTen = cleanPhone.slice(2);
    return `+91 ${lastTen.slice(0, 5)} ${lastTen.slice(5)}`;
  }

  // Format: 98765 43210
  if (cleanPhone.length === 10) {
    return `${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`;
  }

  return phone;
};

/**
 * Extract last 10 digits from phone for short display
 * @param {string} phone - Phone number
 * @returns {string} - Last 10 digits
 */
export const getLastTenDigits = (phone) => {
  const cleanPhone = phone.replace(/\D/g, '');
  return cleanPhone.slice(-10);
};

export default {
  normalizePhoneNumber,
  isValidPhoneNumber,
  formatPhoneNumberForDisplay,
  getLastTenDigits,
};
