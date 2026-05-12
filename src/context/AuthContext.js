import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { useRouter, useSegments } from 'expo-router';
import { Platform } from 'react-native';

export const SafeStorage = {
  getItemAsync: async (key) => {
    if (Platform.OS === 'web') {
      return localStorage.getItem(key);
    }
    return await SecureStore.getItemAsync(key);
  },
  setItemAsync: async (key, value) => {
    if (Platform.OS === 'web') {
      localStorage.setItem(key, value);
      return;
    }
    return await SecureStore.setItemAsync(key, value);
  },
  deleteItemAsync: async (key) => {
    if (Platform.OS === 'web') {
      localStorage.removeItem(key);
      return;
    }
    return await SecureStore.deleteItemAsync(key);
  }
};

const AuthContext = createContext({
  user: null, // { role: 'student' | 'tutor' | 'parent' | 'admin', name: string }
  isLoading: true,
  selectedChildId: null,
  setSelectedChildId: () => {},
  login: (role) => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

const MOCK_USERS = {
  'student@tutoring.com': { password: 'student123', role: 'student', name: 'Alex Johnson', timezone: 'America/New_York' },
  'tutor@tutoring.com': { password: 'tutor123', role: 'tutor', name: 'Dr. Sarah Smith', timezone: 'Asia/Kolkata' },
  'parent@tutoring.com': { 
    password: 'parent123', 
    role: 'parent', 
    name: 'Robert Wilson', 
    timezone: 'Europe/London',
    children: [
      { id: 's1', name: 'Alexander', grade: 'Grade 11', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200' },
      { id: 's2', name: 'Sarah', grade: 'Grade 9', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200' }
    ]
  },
  'admin@tutoring.com': { password: 'admin123', role: 'admin', name: 'System Admin', timezone: 'UTC' },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [selectedChildId, setSelectedChildId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    loadUser();
  }, []);

  useEffect(() => {
    if (selectedChildId) {
      SafeStorage.setItemAsync('last_selected_child', selectedChildId);
    }
  }, [selectedChildId]);

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!user && !inAuthGroup) {
      // Redirect to login if not authenticated
      router.replace('/(auth)/login');
    } else if (user && inAuthGroup) {
      // Redirect to their role's dashboard if they are in auth screens
      router.replace(`/(${user.role})`);
    }
  }, [user, segments, isLoading]);

  async function loadUser() {
    // Safety timeout: Ensure we always hide splash screen within 3 seconds
    const safetyTimeout = setTimeout(() => {
      if (isLoading) {
        console.warn("Auth initialization took too long, forcing load completion.");
        setIsLoading(false);
      }
    }, 3000);

    try {
      const storedUser = await SafeStorage.getItemAsync('user_session');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        
        if (parsedUser.role === 'parent') {
          const lastChild = await SafeStorage.getItemAsync('last_selected_child');
          if (lastChild && parsedUser.children.some(c => c.id === lastChild)) {
            setSelectedChildId(lastChild);
          } else if (parsedUser.children.length > 0) {
            setSelectedChildId(parsedUser.children[0].id);
          }
        }
      }
    } catch (e) {
      console.error("Failed to load user", e);
    } finally {
      clearTimeout(safetyTimeout);
      setIsLoading(false);
    }
  }

  const loginWithOTP = async (userData) => {
    /**
     * Login user after successful OTP verification
     * @param {object} userData - User data from OTP verification response
     */
    try {
      // Set user in context to trigger redirect
      setUser(userData);
      
      // Store in secure storage
      await SafeStorage.setItemAsync('user_session', JSON.stringify(userData));

      // Handle parent's child selection
      if (userData.role === 'parent' && userData.children && userData.children.length > 0) {
        const lastChild = await SafeStorage.getItemAsync('last_selected_child');
        if (lastChild && userData.children.some(c => c.id === lastChild)) {
          setSelectedChildId(lastChild);
        } else {
          setSelectedChildId(userData.children[0].id);
        }
      }

      return userData;
    } catch (error) {
      console.error('Failed to login with OTP:', error);
      throw error;
    }
  };

  const login = async (email, password) => {
    return new Promise(async (resolve, reject) => {
      const foundUser = MOCK_USERS[email.toLowerCase()];
      
      if (foundUser && foundUser.password === password) {
        const userData = {
          role: foundUser.role,
          name: foundUser.name,
          timezone: foundUser.timezone,
          email: email.toLowerCase(),
          id: 'user_' + Math.random().toString(36).substr(2, 9),
          children: foundUser.children || []
        };
        
        if (userData.role === 'parent' && userData.children.length > 0) {
          const lastChild = await SafeStorage.getItemAsync('last_selected_child');
          if (lastChild && userData.children.some(c => c.id === lastChild)) {
            setSelectedChildId(lastChild);
          } else {
            setSelectedChildId(userData.children[0].id);
          }
        }
        
        setUser(userData);
        await SafeStorage.setItemAsync('user_session', JSON.stringify(userData));
        
        // Ensure we also have a deviceId for attendance
        let deviceId = await SafeStorage.getItemAsync('deviceId');
        if (!deviceId) {
          deviceId = 'uuid-' + Math.random().toString(36).substr(2, 9);
          await SafeStorage.setItemAsync('deviceId', deviceId);
        }
        
        resolve(userData);
      } else {
        reject(new Error('Invalid email or password'));
      }
    });
  };

  const logout = async () => {
    setUser(null);
    await SafeStorage.deleteItemAsync('user_session');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, loginWithOTP, selectedChildId, setSelectedChildId }}>
      {children}
    </AuthContext.Provider>
  );
}
