"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useResetPassword } from "@/hooks/useAuth";
import { AxiosError } from "axios";

const ResetPasswordForm = () => {
    const searchParams = useSearchParams();
    const [token, setToken] = useState<string | null>(null);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    
    const resetPasswordMutation = useResetPassword();
    const isSuccess = resetPasswordMutation.isSuccess;

    useEffect(() => {
        // Get token from URL query parameters
        const tokenParam = searchParams.get("token");
        setToken(tokenParam);
    }, [searchParams]);

    const validatePassword = (pass: string): string | null => {
        if (pass.length < 8) {
            return "Password must be at least 8 characters long";
        }
        if (!/(?=.*[a-z])/.test(pass)) {
            return "Password must contain at least one lowercase letter";
        }
        if (!/(?=.*[A-Z])/.test(pass)) {
            return "Password must contain at least one uppercase letter";
        }
        if (!/(?=.*\d)/.test(pass)) {
            return "Password must contain at least one number";
        }
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // Validate password
        const passwordError = validatePassword(password);
        if (passwordError) {
            setError(passwordError);
            return;
        }

        // Check if passwords match
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        // Check if token exists
        if (!token) {
            setError("Invalid or missing reset token");
            return;
        }

        resetPasswordMutation.mutate({ token, password });
    };

    // If no token, show error
    if (!token) {
        return (
            <div 
                className="flex items-center justify-center min-h-screen background-comp"
                style={{ 
                    backgroundImage: "url('/login/bgimage.png')",
                    backgroundColor: "#00070F",
                    backgroundSize: "auto",
                    backgroundPosition: "center top",
                    backgroundRepeat: "no-repeat"
                }}
            >
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10 w-full max-w-2xl mx-4">
                    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl text-center">
                        <svg 
                            className="w-16 h-16 mx-auto text-red-500 mb-4" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                strokeWidth={2} 
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
                            />
                        </svg>
                        <h2 className="text-2xl font-bold text-white mb-4">Invalid Reset Link</h2>
                        <p className="text-gray-300 mb-6">
                            This password reset link is invalid or has expired. Please request a new one.
                        </p>
                        <Link 
                            href="/forgot-password"
                            className="inline-block px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all"
                        >
                            Request New Link
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div 
            className="flex items-center justify-center min-h-screen background-comp"
            style={{ 
                backgroundImage: "url('/login/bgimage.png')",
                backgroundColor: "#00070F",
                backgroundSize: "auto",
                backgroundPosition: "center top",
                backgroundRepeat: "no-repeat"
            }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/20"></div>
            
            {/* Reset Password Card */}
            <div className="relative z-10 w-full max-w-2xl mx-4">
                <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
                    {/* Back to Login */}
                    <div className="mb-6">
                        <Link 
                            href="/login" 
                            className="flex items-center text-gray-300 hover:text-white transition-colors text-sm"
                        >
                            <svg 
                                className="w-4 h-4 mr-2" 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                            >
                                <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth={2} 
                                    d="M10 19l-7-7m0 0l7-7m-7 7h18" 
                                />
                            </svg>
                            Back to login
                        </Link>
                    </div>

                    {/* Header */}
                    <div className="text-start mb-8">
                        <h1 className="text-3xl font-bold text-white mb-4 heading-malking">Reset Password</h1>
                        <p className="text-gray-300 text-sm">
                            Enter your new password below.
                        </p>
                    </div>

                    {isSuccess ? (
                        /* Success Message */
                        <div className="text-center py-8">
                            <div className="mb-6">
                                <svg 
                                    className="w-16 h-16 mx-auto text-green-500" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                >
                                    <path 
                                        strokeLinecap="round" 
                                        strokeLinejoin="round" 
                                        strokeWidth={2} 
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                                    />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-4">Password Reset Successful!</h2>
                            <p className="text-gray-300 mb-6">
                                Your password has been successfully reset.
                            </p>
                            <p className="text-gray-400 text-sm">
                                Redirecting to login page...
                            </p>
                        </div>
                    ) : (
                        /* Form */
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {/* Error Message */}
                            {(error || resetPasswordMutation.isError) && (
                                <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                                    <p className="text-red-300 text-sm">
                                        {error || (resetPasswordMutation.error instanceof AxiosError 
                                            ? resetPasswordMutation.error.response?.data?.detail?.[0]?.msg || "Failed to reset password"
                                            : "Something went wrong. Please try again.")}
                                    </p>
                                </div>
                            )}

                            {/* New Password Field */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                                    New Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        disabled={resetPasswordMutation.isPending}
                                        className="w-full px-4 py-3 pr-12 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                        placeholder="Enter new password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                                    >
                                        {showPassword ? (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                <p className="text-xs text-gray-400 mt-2">
                                    Must be at least 8 characters with uppercase, lowercase, and numbers
                                </p>
                            </div>

                            {/* Confirm Password Field */}
                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                                    Confirm New Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? "text" : "password"}
                                        required
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        disabled={resetPasswordMutation.isPending}
                                        className="w-full px-4 py-3 pr-12 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                        placeholder="Confirm new password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                                    >
                                        {showConfirmPassword ? (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="flex justify-center mt-8">
                                <motion.button
                                    type="submit"
                                    disabled={resetPasswordMutation.isPending}
                                    className="w-44 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 border-2 border-cyan-400 px-6 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    whileHover={!resetPasswordMutation.isPending ? {
                                        scale: 1.05,
                                        boxShadow: "0 20px 40px rgba(6, 182, 212, 0.3)"
                                    } : {}}
                                    whileTap={!resetPasswordMutation.isPending ? { scale: 0.95 } : {}}
                                >
                                    {resetPasswordMutation.isPending ? (
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <span>Reset Password</span>
                                    )}
                                </motion.button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordForm;
