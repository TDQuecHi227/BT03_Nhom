import React, { useState } from 'react';
import { KeyRound, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { AuthCard } from '../../components/common/AuthCard';

interface OTPStepProps {
  email: string;
  onVerify: (otp: string) => void;
  onResend: () => void;
  isLoading: boolean;
}

export const OTPStep: React.FC<OTPStepProps> = ({ email, onVerify, onResend, isLoading }) => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp || otp.length < 4) {
      setError('Please enter a valid OTP code');
      return;
    }
    setError('');
    onVerify(otp);
  };

  return (
    <AuthCard 
      title="Check your email" 
      description={`We sent a verification code to ${email}`}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Verification Code"
          type="text"
          placeholder="Enter the 6-digit code"
          value={otp}
          onChange={(e) => {
            setOtp(e.target.value);
            if (error) setError('');
          }}
          error={error}
          leftIcon={<KeyRound className="w-5 h-5" />}
          autoComplete="one-time-code"
          maxLength={6}
          required
        />
        <Button 
          type="submit" 
          fullWidth 
          isLoading={isLoading}
          rightIcon={<CheckCircle2 className="w-4 h-4" />}
        >
          Verify Code
        </Button>
        <div className="text-center text-sm">
          <span className="text-gray-500">Didn't receive the email? </span>
          <button 
            type="button"
            onClick={onResend}
            className="font-medium text-primary-600 hover:text-primary-500 transition-colors"
          >
            Click to resend
          </button>
        </div>
      </form>
    </AuthCard>
  );
};
