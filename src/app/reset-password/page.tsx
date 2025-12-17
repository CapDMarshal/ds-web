import { Suspense } from "react";
import ResetPasswordForm from "./ResetPasswordForm";

// Loading component for Suspense fallback
const LoadingFallback = () => {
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
                    <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-white text-lg">Loading...</p>
                </div>
            </div>
        </div>
    );
};

const ResetPasswordPage = () => {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <ResetPasswordForm />
        </Suspense>
    );
};

export default ResetPasswordPage;
