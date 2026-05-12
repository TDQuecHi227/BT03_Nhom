import React, { useState, useEffect } from 'react';
import { EmailStep } from './EmailStep';
import { OTPStep } from './OTPStep';
import { ResetStep } from './ResetStep';
import { AuthCard } from '../../components/common/AuthCard';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../Utils/hooks';
import {
  forgotPassword,
  verifyOTP,
  resetPassword,
  clearErrors,
  clearMessages,
  resetAuthState
} from '../../Utils/slices/authSlice';

export type ForgotPasswordStep = 'EMAIL' | 'OTP' | 'RESET' | 'SUCCESS';

export const ForgotPasswordPage: React.FC = () => {
  const [step, setStep] = useState<ForgotPasswordStep>('EMAIL');

  const dispatch = useAppDispatch();
  const { isLoading, error, successMessage, email, resetToken } = useAppSelector((state) => state.auth);

  // Clear errors and messages when step changes
  useEffect(() => {
    dispatch(clearErrors());
    dispatch(clearMessages());
  }, [step, dispatch]);

  const handleSendOTP = async (submittedEmail: string) => {
    const resultAction = await dispatch(forgotPassword(submittedEmail));
    if (forgotPassword.fulfilled.match(resultAction)) {
      setStep('OTP');
    }
  };

  const handleVerifyOTP = async (otp: string) => {
    if (!email) return;
    const resultAction = await dispatch(verifyOTP({ email, otp }));
    if (verifyOTP.fulfilled.match(resultAction)) {
      setStep('RESET');
    }
  };

  const handleResendOTP = async () => {
    if (email) {
      await dispatch(forgotPassword(email));
    }
  };

  const handleResetPassword = async (password: string) => {
    if (!resetToken) return;
    const resultAction = await dispatch(resetPassword({ resetToken, newPassword: password }));
    if (resetPassword.fulfilled.match(resultAction)) {
      setStep('SUCCESS');
    }
  };

  const handleGoToLogin = () => {
    dispatch(resetAuthState());
    setStep('EMAIL');
    alert('Navigating to login page...'); // Replace with actual router navigation
  };

  return (
    <div className="relative">
      {/* Global Error/Success Toasts can be added here if needed, or shown inside components */}
      {(error || successMessage) && (
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-md flex items-start">
              <AlertCircle className="w-5 h-5 text-red-500 mr-3 shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}
          {successMessage && step !== 'SUCCESS' && (
            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-md shadow-md flex items-start">
              <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0 mt-0.5" />
              <p className="text-sm text-green-700">{successMessage}</p>
            </div>
          )}
        </div>
      )}

      {step === 'EMAIL' && (
        <EmailStep onNext={handleSendOTP} isLoading={isLoading} />
      )}

      {step === 'OTP' && (
        <OTPStep
          email={email || ''}
          onVerify={handleVerifyOTP}
          onResend={handleResendOTP}
          isLoading={isLoading}
        />
      )}

      {step === 'RESET' && (
        <ResetStep onSubmit={handleResetPassword} isLoading={isLoading} />
      )}

      {step === 'SUCCESS' && (
        <AuthCard title="Password Reset Successfully!" className="text-center">
          <div className="flex flex-col items-center justify-center space-y-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="text-gray-600">
              Your password has been reset successfully. You can now login with your new password.
            </p>
            <button
              className="mt-4 w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
              onClick={handleGoToLogin}
            >
              Go to Login
            </button>
          </div>
        </AuthCard>
      )}
    </div>
  );
};
