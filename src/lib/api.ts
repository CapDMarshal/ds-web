import axiosInstance from './axios';

// Types
export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    access_token: string;
    token_type: string;
}

export interface ValidationError {
    detail: Array<{
        loc: (string | number)[];
        msg: string;
        type: string;
    }>;
}

export interface ForgotPasswordRequest {
    email: string;
}

export interface ResetPasswordRequest {
    token: string;
    password: string;
}

export interface User {
    id: string;
    email: string;
    username: string;
    bio: string | null;
    avatar_url: string | null;
    app_role: string;
    division_role: string;
}

// API functions
export const authApi = {
    login: async (data: LoginRequest): Promise<LoginResponse> => {
        const response = await axiosInstance.post<LoginResponse>('/api/login', data);
        return response.data;
    },
    
    forgotPassword: async (data: ForgotPasswordRequest): Promise<string> => {
        const response = await axiosInstance.post<string>('/api/forgot-password', data);
        return response.data;
    },
    
    resetPassword: async (data: ResetPasswordRequest): Promise<string> => {
        const response = await axiosInstance.post<string>('/api/reset-password', data);
        return response.data;
    },
    
    // Get current user data
    getMe: async (): Promise<User> => {
        const response = await axiosInstance.get<User>('/api/me');
        return response.data;
    },
    
    // Store token after successful login
    setToken: (token: string) => {
        localStorage.setItem('access_token', token);
        // Also store in cookie for middleware
        document.cookie = `access_token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Strict`;
    },
    
    // Remove token on logout
    removeToken: () => {
        localStorage.removeItem('access_token');
        // Also remove from cookie
        document.cookie = 'access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    },
    
    // Get stored token
    getToken: (): string | null => {
        return localStorage.getItem('access_token');
    },
};
