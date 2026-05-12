import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Alert } from 'react-bootstrap';
import { verifyOtp, clearError } from '../../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';

const OtpVerification = ({ email }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = [useRef(), useRef(), useRef(), useRef(), useRef(), useRef()];

  useEffect(() => {
    if (error) dispatch(clearError());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Focus next input
    if (value && index < 5) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otpCode.length !== 6) return;

    const result = await dispatch(verifyOtp({ email, otpCode }));
    if (verifyOtp.fulfilled.match(result)) {
      // Success! Redirect to login
      navigate('/login', { state: { message: 'Xác thực thành công! Vui lòng đăng nhập.' } });
    }
  };

  return (
    <div className="otp-verification">
      <h3 className="card-title text-center mb-2">Xác thực OTP</h3>
      <p className="card-subtitle text-center mb-4">
        Mã OTP đã được gửi đến <strong>{email}</strong>
      </p>

      {error && (
        <Alert variant="danger" className="login-alert">
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <div className="otp-input-container d-flex justify-content-between mb-4">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={inputRefs[index]}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="otp-digit-input"
              autoFocus={index === 0}
            />
          ))}
        </div>

        <Button
          type="submit"
          className="btn-submit"
          disabled={loading || otp.join('').length !== 6}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
              Đang xác thực...
            </>
          ) : (
            'Xác nhận'
          )}
        </Button>

        <p className="register-hint text-center mt-3">
          Không nhận được mã? <a href="#" className="register-link">Gửi lại</a>
        </p>
      </form>
    </div>
  );
};

export default OtpVerification;
