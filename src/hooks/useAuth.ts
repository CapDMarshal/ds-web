"use client";

import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { authApi, LoginRequest, ForgotPasswordRequest, ResetPasswordRequest } from "@/lib/api";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";

export const useLogin = () => {
    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: LoginRequest) => authApi.login(data),
        onSuccess: (data) => {
            // Store token
            authApi.setToken(data.access_token);
            // Invalidate queries if needed
            queryClient.invalidateQueries();
            // Redirect to dashboard
            router.push("/dashboard");
        },
        onError: (error: AxiosError<any>) => {
            console.error("Login failed:", error);
        },
    });
};

export const useForgotPassword = () => {
    return useMutation({
        mutationFn: (data: ForgotPasswordRequest) => authApi.forgotPassword(data),
        onError: (error: AxiosError<any>) => {
            console.error("Forgot password failed:", error);
        },
    });
};

export const useResetPassword = () => {
    const router = useRouter();
    
    return useMutation({
        mutationFn: (data: ResetPasswordRequest) => authApi.resetPassword(data),
        onSuccess: () => {
            // Redirect to login after 2 seconds
            setTimeout(() => {
                router.push("/login");
            }, 2000);
        },
        onError: (error: AxiosError<any>) => {
            console.error("Reset password failed:", error);
        },
    });
};

export const useLogout = () => {
    const router = useRouter();
    const queryClient = useQueryClient();

    return () => {
        authApi.removeToken();
        queryClient.clear();
        router.push("/login");
    };
};

export const useAuth = () => {
    const token = typeof window !== "undefined" ? authApi.getToken() : null;
    const isAuthenticated = !!token;

    return {
        isAuthenticated,
        token,
    };
};

export const useUser = () => {
    // Check if we're on the client side
    const isClient = typeof window !== 'undefined';
    const hasToken = isClient && !!authApi.getToken();

    return useQuery({
        queryKey: ['user'],
        queryFn: authApi.getMe,
        enabled: hasToken, // Only run if token exists and we're on client
        retry: 1,
    });
};
