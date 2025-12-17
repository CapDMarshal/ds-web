"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useForgotPassword } from "@/hooks/useAuth";
import { AxiosError } from "axios";

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState("");
    const forgotPasswordMutation = useForgotPassword();
    const isSubmitted = forgotPasswordMutation.isSuccess;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        forgotPasswordMutation.mutate({ email });
    };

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
            
            {/* Forgot Password Card */}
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
                        <h1 className="text-3xl font-bold text-white mb-4 heading-malking">Forget Password?</h1>
                        <p className="text-gray-300 text-sm">
                            Don't worry, happens to all of us. Enter your email below to recover your password.
                        </p>
                    </div>

                    {isSubmitted ? (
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
                            <h2 className="text-2xl font-bold text-white mb-4">Check Your Email</h2>
                            <p className="text-gray-300 mb-2">
                                We've sent a password reset link to:
                            </p>
                            <p className="text-cyan-400 font-semibold mb-6">{email}</p>
                            <p className="text-gray-400 text-sm mb-8">
                                Click the link in the email to reset your password. If you don't see it, check your spam folder.
                            </p>
                            <button
                                onClick={() => forgotPasswordMutation.reset()}
                                className="text-cyan-400 hover:text-cyan-300 text-sm font-medium"
                            >
                                Didn't receive the email? Try again
                            </button>
                        </div>
                    ) : (
                        /* Form */
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {/* Error Message */}
                            {forgotPasswordMutation.isError && (
                                <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                                    <p className="text-red-300 text-sm">
                                        {forgotPasswordMutation.error instanceof AxiosError 
                                            ? forgotPasswordMutation.error.response?.data?.detail?.[0]?.msg || "Failed to send reset email"
                                            : "Something went wrong. Please try again."}
                                    </p>
                                </div>
                            )}

                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={forgotPasswordMutation.isPending}
                                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder="example@email.com"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="flex justify-center mt-8">
                                <motion.button
                                    type="submit"
                                    disabled={forgotPasswordMutation.isPending}
                                    className="w-36 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 border-2 border-cyan-400 px-6 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    whileHover={!forgotPasswordMutation.isPending ? {
                                        scale: 1.05,
                                        boxShadow: "0 20px 40px rgba(6, 182, 212, 0.3)"
                                    } : {}}
                                    whileTap={!forgotPasswordMutation.isPending ? { scale: 0.95 } : {}}
                                >
                                    {forgotPasswordMutation.isPending ? (
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <span>Submit</span>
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

export default ForgotPasswordPage;
