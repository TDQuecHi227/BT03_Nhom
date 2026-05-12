import React, { useState } from 'react';
import { Lock, Eye, EyeOff, Save } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { AuthCard } from '../../components/common/AuthCard';

interface ResetStepProps {
  onSubmit: (password: string) => void;
  isLoading: boolean;
}

export const ResetStep: React.FC<ResetStepProps> = ({ onSubmit, isLoading }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    onSubmit(password);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <AuthCard 
      title="Set new password" 
      description="Your new password must be different from previously used passwords."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="New Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter new password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error) setError('');
          }}
          leftIcon={<Lock className="w-5 h-5" />}
          rightIcon={
            <button 
              type="button" 
              onClick={togglePasswordVisibility}
              className="focus:outline-none hover:text-gray-600 transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          }
          required
        />
        <Input
          label="Confirm Password"
          type={showPassword ? "text" : "password"}
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (error) setError('');
          }}
          error={error}
          leftIcon={<Lock className="w-5 h-5" />}
          required
        />
        <Button 
          type="submit" 
          fullWidth 
          isLoading={isLoading}
          rightIcon={<Save className="w-4 h-4" />}
        >
          Reset Password
        </Button>
      </form>
    </AuthCard>
  );
};
