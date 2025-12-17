# API Integration Documentation

## Overview
This project uses **React Query** (@tanstack/react-query) for server state management and **Axios** for HTTP requests.

## Installed Packages
- `@tanstack/react-query` - Server state management
- `axios` - HTTP client

## Project Structure

```
src/
├── lib/
│   ├── axios.ts          # Axios instance with interceptors
│   └── api.ts            # API functions and types
├── hooks/
│   └── useAuth.ts        # Authentication hooks
└── components/
    └── QueryProvider.tsx  # React Query provider
```

## Files Created

### 1. `src/lib/axios.ts`
Axios instance with request/response interceptors:
- Automatically adds Bearer token to requests
- Handles 401 errors (redirects to login)
- Base URL configured for your API

### 2. `src/lib/api.ts`
API functions and TypeScript types:
- `authApi.login()` - Login endpoint
- `authApi.setToken()` - Store token in localStorage
- `authApi.removeToken()` - Remove token
- `authApi.getToken()` - Get stored token

### 3. `src/hooks/useAuth.ts`
Custom authentication hooks:
- `useLogin()` - Login mutation hook
- `useLogout()` - Logout function
- `useAuth()` - Get authentication status

### 4. `src/components/QueryProvider.tsx`
React Query provider for the app

## Usage

### Login
```tsx
import { useLogin } from "@/hooks/useAuth";

const LoginPage = () => {
    const loginMutation = useLogin();
    
    const handleSubmit = (e) => {
        e.preventDefault();
        loginMutation.mutate({ 
            email: "user@example.com", 
            password: "password" 
        });
    };
    
    return (
        <form onSubmit={handleSubmit}>
            {loginMutation.isPending && <p>Loading...</p>}
            {loginMutation.isError && <p>Error: {loginMutation.error.message}</p>}
            {/* form fields */}
        </form>
    );
};
```

### Check Authentication Status
```tsx
import { useAuth } from "@/hooks/useAuth";

const Component = () => {
    const { isAuthenticated, token } = useAuth();
    
    if (!isAuthenticated) {
        return <div>Please login</div>;
    }
    
    return <div>Welcome!</div>;
};
```

### Logout
```tsx
import { useLogout } from "@/hooks/useAuth";

const Component = () => {
    const logout = useLogout();
    
    return <button onClick={logout}>Logout</button>;
};
```

### Making Other API Calls
Add new functions to `src/lib/api.ts`:

```typescript
import axiosInstance from './axios';

export const userApi = {
    getProfile: async () => {
        const response = await axiosInstance.get('/api/profile');
        return response.data;
    },
    
    updateProfile: async (data: any) => {
        const response = await axiosInstance.put('/api/profile', data);
        return response.data;
    },
};
```

Then use with React Query:

```tsx
import { useQuery } from '@tanstack/react-query';
import { userApi } from '@/lib/api';

const Profile = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['profile'],
        queryFn: userApi.getProfile,
    });
    
    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error loading profile</div>;
    
    return <div>{data.name}</div>;
};
```

## API Response Handling

### Success Response
```json
{
  "access_token": "eyJhbGci...",
  "token_type": "bearer"
}
```

### Error Response (422)
```json
{
  "detail": [
    {
      "loc": ["body", "email"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

## Token Storage
- Tokens are stored in `localStorage` with key `access_token`
- Automatically added to all requests via Axios interceptor
- Removed on logout or 401 error

## Environment Variables (Optional)
You can move the API URL to environment variables:

`.env.local`:
```
NEXT_PUBLIC_API_URL=https://hulkier-subovoid-edwina.ngrok-free.dev
```

Then update `src/lib/axios.ts`:
```typescript
const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    // ...
});
```

## Notes
- The login page now has full API integration
- Loading states and error handling are implemented
- Successful login redirects to `/dashboard`
- Tokens are automatically included in all API requests
