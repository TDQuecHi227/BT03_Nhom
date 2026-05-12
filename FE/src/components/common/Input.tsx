import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, leftIcon, rightIcon, fullWidth = true, id, ...props }, ref) => {
    
    const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;
    const widthStyle = fullWidth ? "w-full" : "";
    
    return (
      <div className={`${widthStyle} flex flex-col space-y-1.5`}>
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              {leftIcon}
            </div>
          )}
          <input
            id={inputId}
            ref={ref}
            className={`
              flex h-11 w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 
              transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium 
              placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 
              focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50
              ${error ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300'}
              ${leftIcon ? 'pl-10' : ''}
              ${rightIcon ? 'pr-10' : ''}
              ${className}
            `}
            {...props}
          />
          {rightIcon && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400">
              {rightIcon}
            </div>
          )}
        </div>
        {error && (
          <p className="text-sm text-red-500 mt-1">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
