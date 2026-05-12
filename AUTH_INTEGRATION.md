# WhatsApp OTP Authentication Integration

This document explains the authentication integration between the My-Home-Tutoring React Native application and the backend WhatsApp OTP authentication APIs.

## Overview

The sign-in flow has been completely refactored to use backend OTP-based authentication instead of local mock data. The app now:

1. Accepts a phone number from the user
2. Sends it to the backend to request an OTP via WhatsApp
3. Verifies the OTP and receives JWT tokens
4. Stores tokens securely and logs the user in
5. Redirects to the appropriate dashboard based on user role

## Files Created/Modified

### New Files

#### 1. `src/services/authService.js`
Main authentication service that handles all API calls to the backend:

- `requestOTP(phone)` - Send OTP request to backend
- `verifyOTP(phone, otp)` - Verify OTP and login
- `refreshAccessToken()` - Refresh expired access token
- `getAccessToken()` - Retrieve stored access token
- `getCurrentUser()` - Get currently logged-in user
- `storeAuthTokens(accessToken, refreshToken)` - Save tokens securely
- `storeUserData(user)` - Save user information
- `storePhoneNumber(phone)` - Remember phone for future logins
- `getSavedPhoneNumber()` - Retrieve saved phone number
- `logout()` - Clear all stored authentication data

**Key Features:**
- Uses axios for HTTP requests
- Automatic token injection in request headers
- Automatic token refresh on 401 responses
- Comprehensive error handling
- Uses SafeStorage for both web (localStorage) and mobile (SecureStore)

#### 2. `src/utils/phoneNormalization.js`
Utility functions for phone number handling:

- `normalizePhoneNumber(phone)` - Prepend 91 if 10 digits
- `isValidPhoneNumber(phone)` - Validate phone format
- `formatPhoneNumberForDisplay(phone)` - Format for UI display
- `getLastTenDigits(phone)` - Extract last 10 digits

#### 3. `src/utils/authHelpers.js`
Helper functions for authentication logic:

- `getDashboardRoute(role)` - Get dashboard path based on role
- `formatAuthData(userData, tokens)` - Format auth data for storage
- `createResendCountdown(initialSeconds)` - Initialize countdown state

### Modified Files

#### `app/(auth)/login.js`
Complete rewrite to integrate backend APIs:

**Changes:**
- Removed complex multi-step workflow (welcome, register, demo)
- Simplified to 2-step flow: Phone Entry → OTP Verification
- Integrated backend API calls with error handling
- Added resend OTP countdown (30 seconds)
- Automatic phone number normalization
- Loading states and error messages
- Success messages with auto-clear
- Token and user data storage
- Role-based redirection
- Optional phone number remembering

## Installation

### 1. Install Dependencies

```bash
npm install axios
```

If using Expo:
```bash
expo install axios
```

### 2. Configure Environment Variables

Create a `.env` file in the root of your project:

```env
EXPO_PUBLIC_API_URL=http://localhost:5000
```

For production:
```env
EXPO_PUBLIC_API_URL=https://api.yourdomain.com
```

The URL should point to your backend server where the auth endpoints are available.

### 3. Update AuthContext (if needed)

The `SafeStorage` helper in `AuthContext.js` automatically handles storage for both web and mobile platforms. No changes needed.

## API Integration Details

### Backend Endpoints Used

#### 1. Request OTP
```
POST /api/v1/auth/request-otp
Content-Type: application/json

{
  "phone": "919876543210"
}

Response:
{
  "success": true,
  "message": "OTP sent successfully"
}
```

#### 2. Verify OTP
```
POST /api/v1/auth/verify-otp
Content-Type: application/json

{
  "phone": "919876543210",
  "otp": "123456"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "uuid-1234",
      "name": "John Doe",
      "role": "parent",
      "email": "john@example.com"
    }
  }
}
```

#### 3. Refresh Token (Optional)
```
POST /api/v1/auth/refresh-token
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}

Response:
{
  "success": true,
  "data": {
    "accessToken": "new_access_token",
    "refreshToken": "new_refresh_token"
  }
}
```

## Authentication Flow

```
┌─────────────────┐
│ User enters     │
│ phone number    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ requestOTP()    │
│ API call        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Phone stored,   │
│ OTP screen      │
│ shown, timer    │
│ starts (30s)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ User enters OTP │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ verifyOTP()     │
│ API call        │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ Tokens stored securely  │
│ User data saved         │
│ Redirect to dashboard   │
│ based on role:          │
│ - admin → /admin        │
│ - tutor → /tutor        │
│ - parent → /parent      │
└─────────────────────────┘
```

## Storage Structure

### localStorage/SecureStore Keys

```
accessToken          → JWT access token for API requests
refreshToken         → JWT refresh token for token refresh
userData             → JSON object with user details
savedPhone          → Phone number for quick re-login
```

### User Data Structure

```javascript
{
  id: "uuid-string",
  name: "User Name",
  role: "parent|tutor|admin",
  email: "user@example.com",
  phone: "919876543210",
  timezone: "Asia/Kolkata"
}
```

## Error Handling

The authentication service provides comprehensive error handling:

### Phone Number Errors
- "Phone number is required"
- "Enter a valid 10-digit mobile number"

### OTP Request Errors
- Network failures with retry capability
- Backend error messages displayed to user
- Timeout handling (10 seconds)

### OTP Verification Errors
- Invalid OTP length validation
- OTP expiry handling
- Network failures with error display

### Token Errors
- Automatic token refresh on 401 response
- Logout on refresh failure
- Missing token handling

## Features Implemented

✅ Phone number normalization (10 digits → 919XXXXXXX)
✅ Phone number validation
✅ Request OTP with error handling
✅ Verify OTP with error handling
✅ Resend OTP countdown (30 seconds)
✅ Save phone number for future logins
✅ Secure token storage
✅ Role-based dashboard redirection
✅ Loading states
✅ Error messages
✅ Success messages
✅ Automatic token refresh
✅ Support for multiple platforms (iOS, Android, Web)

## Optional Enhancements

### 1. Keyboard Shortcuts
Add support for pressing Enter to submit OTP:

```javascript
<Input
  onKeyPress={({ nativeEvent }) => {
    if (nativeEvent.key === 'Enter' && otp.length === 6) {
      handleVerifyOTP();
    }
  }}
/>
```

### 2. Auto-focus OTP Input
Auto-focus the OTP input when switching to OTP step:

```javascript
useEffect(() => {
  if (step === 'otp') {
    otpInputRef.current?.focus();
  }
}, [step]);
```

### 3. Resend OTP Limit
Add a maximum resend limit:

```javascript
const [resendCount, setResendCount] = useState(0);
const MAX_RESENDS = 3;

if (resendCount >= MAX_RESENDS) {
  // Show error or disable resend
}
```

### 4. OTP Expiry
Track OTP expiry time:

```javascript
const [otpExpiry, setOtpExpiry] = useState(null);
```

## Testing

### Test Cases

1. **Valid Phone Number**
   - Input: "9876543210" → Normalized to "919876543210" ✓

2. **Invalid Phone Number**
   - Input: "123" → Error message shown ✓

3. **Successful OTP Request**
   - Phone normalized and sent to backend
   - OTP screen displayed
   - Timer started ✓

4. **OTP Verification**
   - Valid OTP accepted and user logged in
   - User data stored
   - Redirect to dashboard ✓

5. **Error Handling**
   - Network errors display proper messages
   - Backend errors displayed to user ✓

6. **Resend OTP**
   - Countdown from 30 seconds
   - Button disabled during countdown
   - Resend successful after countdown ✓

### Postman/cURL Testing

#### Request OTP
```bash
curl -X POST http://localhost:5000/api/v1/auth/request-otp \
  -H "Content-Type: application/json" \
  -d '{"phone": "919876543210"}'
```

#### Verify OTP
```bash
curl -X POST http://localhost:5000/api/v1/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone": "919876543210", "otp": "123456"}'
```

## Troubleshooting

### OTP Not Received
- Check phone number is valid
- Verify WhatsApp is installed on device
- Check internet connection
- Backend logs for WhatsApp service status

### Tokens Not Stored
- Verify SafeStorage permissions (iOS/Android)
- Check localStorage available on web
- Check console for storage errors

### API Connection Failed
- Verify API_URL in .env file
- Check backend server is running
- Check CORS configuration on backend
- Network connectivity

### Token Refresh Not Working
- Verify refresh token endpoint exists
- Check refresh token not expired
- Verify backend returns new tokens correctly

## Security Considerations

1. **Token Storage**
   - Tokens stored in secure location (SecureStore on mobile, localStorage on web)
   - Not stored in plain text
   - Cleared on logout

2. **Token Transmission**
   - Always use HTTPS in production
   - Tokens sent in Authorization header
   - CORS configured on backend

3. **OTP Security**
   - OTP only valid for limited time (typically 5-10 minutes)
   - Rate limiting on OTP requests
   - Backend validation

4. **Phone Number**
   - Validated before sending to backend
   - Normalized to prevent variations
   - Can be cleared on logout

## Next Steps

1. Implement additional auth endpoints if needed (logout, change phone, etc.)
2. Add biometric authentication for returning users
3. Implement 2FA for sensitive operations
4. Add auth state persistence across app restarts
5. Monitor auth metrics and errors
6. Add analytics for auth flow

## Support

For issues or questions regarding the authentication integration, check:
- Backend API documentation
- WhatsApp Business API documentation
- Error logs in browser console or device logs
- Network requests in browser DevTools

---

**Last Updated:** May 11, 2026
**Integration Version:** 1.0.0
