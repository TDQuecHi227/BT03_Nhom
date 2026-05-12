import React, { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { AuthCard } from '../../components/common/AuthCard';

interface EmailStepProps {
  onNext: (email: string) => void;
  isLoading: boolean;
}

export const EmailStep: React.FC<EmailStepProps> = ({ onNext, isLoading }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    onNext(email);
  };

  return (
    <AuthCard 
      title="Forgot Password?" 
      description="No worries, we'll send you reset instructions."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Email address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError('');
          }}
          error={error}
          leftIcon={<Mail className="w-5 h-5" />}
          autoComplete="email"
          required
        />
        <Button 
          type="submit" 
          fullWidth 
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Send OTP
        </Button>
        <div className="text-center text-sm">
          <a href="#" className="font-medium text-primary-600 hover:text-primary-500 transition-colors">
            Back to login
          </a>
        </div>
      </form>
    </AuthCard>
  );
};
