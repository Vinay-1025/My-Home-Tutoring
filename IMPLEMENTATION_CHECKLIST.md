# Implementation Checklist & Setup Guide

## Quick Start

### Step 1: Install Dependencies ✓
```bash
npm install axios
# or
yarn add axios
# or with Expo
expo install axios
```

### Step 2: Configure Environment
1. Copy `.env.example` to `.env`
2. Update `EXPO_PUBLIC_API_URL` with your backend URL:
   - Local: `http://localhost:5000`
   - Production: `https://your-api-domain.com`

### Step 3: Files Already Created ✓
- ✅ `src/services/authService.js` - API integration
- ✅ `src/utils/phoneNormalization.js` - Phone formatting utilities
- ✅ `src/utils/authHelpers.js` - Auth helper functions
- ✅ `app/(auth)/login.js` - Updated sign-in page
- ✅ `AUTH_INTEGRATION.md` - Full documentation
- ✅ `.env.example` - Environment template

## Implementation Status

### Core Features
- ✅ Phone number normalization (10 digits → 91XXXXXXXX)
- ✅ Request OTP via backend API
- ✅ Verify OTP and receive JWT tokens
- ✅ Store tokens securely (mobile & web)
- ✅ Store user data in context/storage
- ✅ Role-based dashboard redirection
- ✅ Error handling with user messages
- ✅ Success messages
- ✅ Loading states
- ✅ Phone number persistence
- ✅ Resend OTP countdown (30 seconds)
- ✅ Automatic token refresh on 401
- ✅ Token injection in request headers

### Optional Enhancements (Not Implemented)
- ⬜ Keyboard Enter support for OTP submission
- ⬜ Auto-focus on OTP input
- ⬜ Maximum resend attempt limits
- ⬜ Biometric authentication
- ⬜ Device fingerprinting

## Testing Checklist

### Phone Entry Screen
- [ ] Valid 10-digit number (9876543210) → normalized to 919876543210
- [ ] Valid 12-digit number (919876543210) → accepted as is
- [ ] Invalid number (123) → error shown
- [ ] Empty phone → error shown
- [ ] Button disabled during loading
- [ ] Success message shown after OTP request

### OTP Entry Screen
- [ ] Display phone number being used
- [ ] Accept 6-digit OTP input only
- [ ] Show countdown timer (30s)
- [ ] "Resend OTP" button disabled during countdown
- [ ] "Resend OTP" button enabled after countdown
- [ ] Resend OTP restarts timer
- [ ] Valid OTP → user logged in
- [ ] Invalid OTP → error shown
- [ ] Button disabled during verification
- [ ] "Change Number" button works

### Navigation & Routing
- [ ] After login: Admin → `/admin`
- [ ] After login: Tutor → `/tutor`
- [ ] After login: Parent → `/parent`
- [ ] Tokens stored correctly in SecureStore/localStorage
- [ ] User data accessible via useAuth hook

### Error Scenarios
- [ ] Network error → user-friendly message
- [ ] Backend error → error message displayed
- [ ] Invalid OTP → clear error shown
- [ ] Expired OTP → resend works
- [ ] 401 token error → automatic refresh or logout

## Backend Integration Requirements

Your backend must provide these endpoints:

### POST `/api/v1/auth/request-otp`
```json
{
  "phone": "919876543210"
}
```
Response:
```json
{
  "success": true,
  "message": "OTP sent successfully"
}
```

### POST `/api/v1/auth/verify-otp`
```json
{
  "phone": "919876543210",
  "otp": "123456"
}
```
Response:
```json
{
  "success": true,
  "data": {
    "accessToken": "jwt_token",
    "refreshToken": "jwt_token",
    "user": {
      "id": "user_uuid",
      "name": "User Name",
      "role": "parent|tutor|admin",
      "email": "optional@email.com",
      "phone": "919876543210"
    }
  }
}
```

### POST `/api/v1/auth/refresh-token` (Optional)
```json
{
  "refreshToken": "jwt_refresh_token"
}
```
Response:
```json
{
  "success": true,
  "data": {
    "accessToken": "new_jwt_token",
    "refreshToken": "new_jwt_token"
  }
}
```

## API Headers

All requests include:
```
Authorization: Bearer {accessToken}
Content-Type: application/json
```

## Storage Keys

These keys are used in SecureStore (mobile) or localStorage (web):

```
accessToken      - JWT access token
refreshToken     - JWT refresh token
userData         - User object (JSON)
savedPhone       - Last used phone number
user_session     - Full user session (if using AuthContext)
```

## Debugging Tips

### Enable Logging
Add to `authService.js`:
```javascript
console.log('Request:', { phone });
console.log('Response:', response.data);
console.log('Error:', error.message);
```

### Check Storage (Web)
Open browser DevTools → Application → LocalStorage → check keys

### Check Storage (Mobile)
Use React Native Debugger or expo-storage-utilities

### API Debugging
- Use Postman to test endpoints
- Check backend logs
- Verify CORS configuration
- Check network tab in DevTools

## Common Issues & Solutions

### Issue: Axios not found
**Solution:** Install axios
```bash
npm install axios
```

### Issue: .env not loaded
**Solution:** Restart dev server after creating .env file
```bash
expo start -c
```

### Issue: "Cannot find module 'authService'"
**Solution:** Verify file exists at `src/services/authService.js`

### Issue: Tokens not storing
**Solution:** Check SecureStore permissions in app.json
```json
{
  "plugins": ["expo-secure-store"]
}
```

### Issue: CORS error
**Solution:** Configure CORS on backend
```javascript
app.use(cors({
  origin: 'http://localhost:19006',
  credentials: true
}));
```

### Issue: OTP not received
**Solution:** 
- Check WhatsApp Business API configuration
- Verify phone number format
- Check backend WhatsApp service logs

## Production Deployment Checklist

- [ ] Update API_URL to production backend
- [ ] Enable HTTPS only
- [ ] Verify CORS settings
- [ ] Set up token refresh mechanism
- [ ] Configure secure cookie settings
- [ ] Enable error logging/monitoring
- [ ] Test with real WhatsApp API
- [ ] Set up OTP rate limiting
- [ ] Configure session timeout
- [ ] Enable CSRF protection
- [ ] Review security headers

## Performance Optimization

### Already Implemented
- ✅ Request timeout (10 seconds)
- ✅ Error caching to avoid duplicate requests
- ✅ Async storage operations
- ✅ Loading states to prevent duplicate submissions

### Additional Optimizations
- Add request debouncing for resend
- Cache user data to reduce API calls
- Implement exponential backoff for retries
- Add analytics for auth metrics

## Support Resources

1. **OAuth 2.0 / JWT Documentation**
   - https://jwt.io
   - https://oauth.net

2. **React Native / Expo**
   - https://reactnative.dev
   - https://docs.expo.dev

3. **Axios Documentation**
   - https://axios-http.com

4. **WhatsApp Business API**
   - https://developers.facebook.com/docs/whatsapp

## Next Steps After Integration

1. **Test with Real Backend**
   - Deploy the APIs
   - Test with real WhatsApp service
   - Verify token generation

2. **User Management**
   - Implement user profile update
   - Add password reset
   - Implement logout endpoint

3. **Additional Features**
   - Multi-factor authentication
   - Device management
   - Session management
   - Audit logs

4. **Monitoring**
   - Set up error tracking
   - Monitor auth metrics
   - Track login patterns
   - Alert on failures

---

**Integration Completed:** ✅
**Status:** Ready for testing
**Last Updated:** May 11, 2026
