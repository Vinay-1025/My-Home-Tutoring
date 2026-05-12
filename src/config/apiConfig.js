import { Platform } from 'react-native';

/**
 * Get the API base URL based on platform and environment
 * For Android emulator: use 10.0.2.2 (special alias for host machine)
 * For Android device: use your machine's IP (e.g., 192.168.x.x)
 * For iOS: use localhost or your machine's IP
 * For Web: use localhost
 */

const getApiBaseUrl = () => {
  // Check for explicit environment variable first
//   if (process.env.EXPO_PUBLIC_API_URL) {
//     return process.env.EXPO_PUBLIC_API_URL;
//   }

  // Platform-specific defaults
  if (Platform.OS === 'android') {
    // For Android emulator, 10.0.2.2 is the special alias for host machine
    // return 'http://10.0.2.2:3000';
    
    // For Android physical device, uncomment the line below:
    return 'http://192.168.1.22:3000';
  }
  
  if (Platform.OS === 'ios') {
    // For iOS simulator
    return 'http://localhost:3000';
    
    // For iOS physical device, use your machine's IP (uncomment and update)
    // return 'http://192.168.x.x:3000'; // Replace x.x with your actual IP
  }

  // Web and other platforms
  return 'http://localhost:3000';
};

export const API_BASE_URL = getApiBaseUrl();
