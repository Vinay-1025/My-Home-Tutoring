# Auth Service API Reference

Quick reference guide for using the authentication service throughout your application.

## Import Statement

```javascript
import * as authService from '../../src/services/authService';
```

## API Methods

### 1. Request OTP

Send an OTP request to the user's phone number.

```javascript
import * as authService from '../../src/services/authService';

try {
  const response = await authService.requestOTP('919876543210');
  if (response.success) {
    console.log(response.message); // "OTP sent successfully"
    // Show OTP input screen
  }
} catch (error) {
  console.error('Error:', error.message);
  // Show error to user
}
```

**Parameters:**
- `phone` (string, required): Phone number with country code (e.g., "919876543210")

**Returns:**
- Promise resolving to `{ success: boolean, message: string }`

**Errors:**
- Network errors
- Invalid phone format
- Backend validation errors

---

### 2. Verify OTP

Verify the OTP and authenticate the user.

```javascript
try {
  const response = await authService.verifyOTP('919876543210', '123456');
  if (response.success && response.data) {
    const { user, accessToken, refreshToken } = response.data;
    
    // User is now authenticated
    console.log(`Welcome ${user.name}!`);
    console.log(`Your role: ${user.role}`);
    
    // Navigate to dashboard based on role
    if (user.role === 'admin') {
      navigation.replace('/(admin)');
    } else if (user.role === 'tutor') {
      navigation.replace('/(tutor)');
    } else if (user.role === 'parent') {
      navigation.replace('/(parent)');
    }
  }
} catch (error) {
  console.error('Invalid OTP:', error.message);
}
```

**Parameters:**
- `phone` (string, required): Phone number with country code
- `otp` (string, required): 6-digit OTP

**Returns:**
- Promise resolving to:
```javascript
{
  success: boolean,
  message: string,
  data: {
    accessToken: string,
    refreshToken: string,
    user: {
      id: string,
      name: string,
      role: 'admin' | 'tutor' | 'parent',
      email: string,
      phone: string
    }
  }
}
```

**Errors:**
- Invalid OTP
- Expired OTP
- Too many attempts
- Network errors

---

### 3. Get Current User

Retrieve the currently logged-in user information.

```javascript
const user = await authService.getCurrentUser();

if (user) {
  console.log(`User: ${user.name}`);
  console.log(`Role: ${user.role}`);
  console.log(`Email: ${user.email}`);
} else {
  console.log('No user logged in');
}
```

**Parameters:** None

**Returns:**
- Promise resolving to user object or null

**User Object:**
```javascript
{
  id: string,
  name: string,
  role: 'admin' | 'tutor' | 'parent',
  email: string,
  phone: string
}
```

---

### 4. Get Access Token

Retrieve the current access token for making authenticated API requests.

```javascript
const token = await authService.getAccessToken();

if (token) {
  // Use in custom API calls
  const response = await fetch('https://api.example.com/protected', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
}
```

**Parameters:** None

**Returns:**
- Promise resolving to access token string or null

---

### 5. Get Saved Phone Number

Retrieve the phone number saved from previous login.

```javascript
const savedPhone = await authService.getSavedPhoneNumber();

if (savedPhone) {
  setPhone(savedPhone); // Pre-fill the form
}
```

**Parameters:** None

**Returns:**
- Promise resolving to phone number string or null

---

### 6. Store Auth Tokens

Manually store authentication tokens (usually done automatically).

```javascript
await authService.storeAuthTokens(
  'eyJhbGciOiJIUzI1NiIs...', // accessToken
  'eyJhbGciOiJIUzI1NiIs...'  // refreshToken
);
```

**Parameters:**
- `accessToken` (string, required): JWT access token
- `refreshToken` (string, required): JWT refresh token

**Returns:** Promise<void>

---

### 7. Store User Data

Manually store user information (usually done automatically).

```javascript
await authService.storeUserData({
  id: 'user-123',
  name: 'John Doe',
  role: 'parent',
  email: 'john@example.com',
  phone: '919876543210'
});
```

**Parameters:**
- `user` (object, required): User data object

**Returns:** Promise<void>

---

### 8. Store Phone Number

Save phone number for future quick access.

```javascript
await authService.storePhoneNumber('919876543210');
```

**Parameters:**
- `phone` (string, required): Phone number to save

**Returns:** Promise<void>

---

### 9. Refresh Access Token

Refresh the access token using the refresh token (usually done automatically).

```javascript
try {
  const { accessToken, refreshToken } = await authService.refreshAccessToken();
  console.log('Token refreshed successfully');
} catch (error) {
  console.error('Failed to refresh token, logging out');
  await authService.logout();
}
```

**Parameters:** None

**Returns:**
- Promise resolving to:
```javascript
{
  accessToken: string,
  refreshToken: string
}
```

**Errors:**
- Missing refresh token
- Invalid refresh token
- Backend errors

---

### 10. Logout

Clear all stored authentication data and log out the user.

```javascript
await authService.logout();
console.log('User logged out');

// Navigate to login screen
navigation.replace('/(auth)/login');
```

**Parameters:** None

**Returns:** Promise<void>

**Note:** The phone number is NOT cleared on logout to allow quick re-login.

---

## Usage Examples

### Example 1: Complete Login Flow

```javascript
import * as authService from '../../src/services/authService';
import { normalizePhoneNumber } from '../../src/utils/phoneNormalization';

export function LoginComponent() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOTP = async () => {
    setLoading(true);
    setError('');
    
    try {
      const normalizedPhone = normalizePhoneNumber(phone);
      const response = await authService.requestOTP(normalizedPhone);
      
      if (response.success) {
        setStep('otp');
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    setLoading(true);
    setError('');
    
    try {
      const normalizedPhone = normalizePhoneNumber(phone);
      const response = await authService.verifyOTP(normalizedPhone, otp);
      
      if (response.success) {
        // User logged in, navigate away
        navigation.replace(`/(${response.data.user.role})`);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    // JSX here
  );
}
```

### Example 2: Protected API Calls

```javascript
import * as authService from '../../src/services/authService';

async function fetchUserProfile() {
  try {
    const token = await authService.getAccessToken();
    
    const response = await fetch('/api/v1/user/profile', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.status === 401) {
      // Token expired, try to refresh
      await authService.refreshAccessToken();
      // Retry the request
      return fetchUserProfile();
    }
    
    return response.json();
  } catch (error) {
    console.error('Failed to fetch profile:', error);
  }
}
```

### Example 3: Check Authentication Status

```javascript
import * as authService from '../../src/services/authService';

async function checkAuthStatus() {
  try {
    const user = await authService.getCurrentUser();
    
    if (user) {
      console.log(`Logged in as ${user.name}`);
      // User is authenticated
      return true;
    } else {
      console.log('Not logged in');
      // User is not authenticated
      return false;
    }
  } catch (error) {
    console.error('Auth check failed:', error);
    return false;
  }
}
```

### Example 4: Pre-fill Phone Number

```javascript
import * as authService from '../../src/services/authService';
import { useEffect, useState } from 'react';

export function QuickLoginComponent() {
  const [phone, setPhone] = useState('');

  useEffect(() => {
    async function loadSavedPhone() {
      const savedPhone = await authService.getSavedPhoneNumber();
      if (savedPhone) {
        setPhone(savedPhone);
      }
    }
    
    loadSavedPhone();
  }, []);

  return (
    // Pre-filled phone input
  );
}
```

### Example 5: Handle Token Expiry

```javascript
import * as authService from '../../src/services/authService';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://api.example.com'
});

apiClient.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      try {
        await authService.refreshAccessToken();
        // Retry original request
        return apiClient(error.config);
      } catch (refreshError) {
        // Refresh failed, logout user
        await authService.logout();
        // Redirect to login
        navigation.replace('/(auth)/login');
      }
    }
    return Promise.reject(error);
  }
);
```

---

## Helper Functions

### Phone Normalization

```javascript
import { 
  normalizePhoneNumber, 
  isValidPhoneNumber,
  formatPhoneNumberForDisplay 
} from '../../src/utils/phoneNormalization';

// Normalize
const normalized = normalizePhoneNumber('9876543210');
// Result: '919876543210'

// Validate
if (isValidPhoneNumber('9876543210')) {
  // Valid
}

// Format for display
const formatted = formatPhoneNumberForDisplay('919876543210');
// Result: '+91 98765 43210'
```

### Auth Helpers

```javascript
import { getDashboardRoute } from '../../src/utils/authHelpers';

const route = getDashboardRoute('parent');
// Result: '/parent'

navigation.replace(route);
```

---

## Error Handling Best Practices

```javascript
try {
  const response = await authService.requestOTP(phone);
  
  if (!response.success) {
    // Backend returned error
    showUserError(response.message);
  } else {
    // Success
    proceed();
  }
} catch (error) {
  if (error.message.includes('Network')) {
    showUserError('Network error. Please check your connection.');
  } else if (error.message.includes('timeout')) {
    showUserError('Request timed out. Please try again.');
  } else {
    showUserError(error.message);
  }
}
```

---

## TypeScript Support

If using TypeScript, you can define types:

```typescript
interface User {
  id: string;
  name: string;
  role: 'admin' | 'tutor' | 'parent';
  email: string;
  phone: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    accessToken: string;
    refreshToken: string;
    user: User;
  };
}
```

---

## Common Pitfalls

❌ **Don't:** Call logout from multiple places simultaneously
✅ **Do:** Use a flag to prevent duplicate logout calls

❌ **Don't:** Store sensitive data in regular localStorage
✅ **Do:** Use SafeStorage which automatically uses SecureStore on mobile

❌ **Don't:** Manually modify stored tokens
✅ **Do:** Use the auth service methods for all token operations

❌ **Don't:** Forget to normalize phone numbers
✅ **Do:** Always use `normalizePhoneNumber()` before API calls

❌ **Don't:** Ignore token refresh errors
✅ **Do:** Logout user if token refresh fails

---

**Reference Version:** 1.0.0
**Last Updated:** May 11, 2026
